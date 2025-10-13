import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const dslRuleId = searchParams.get('dslRuleId')

    let multiModelChampions
    if (dslRuleId) {
      multiModelChampions = await db.multiModelChampion.findMany({
        where: { dslRuleId },
        include: {
          dslRule: {
            include: {
              knowledgeObject: true
            }
          }
        }
      })
    } else {
      multiModelChampions = await db.multiModelChampion.findMany({
        include: {
          dslRule: {
            include: {
              knowledgeObject: true
            }
          }
        }
      })
    }

    return NextResponse.json({
      success: true,
      data: multiModelChampions
    })
  } catch (error) {
    console.error('Error fetching multi-model champions:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch multi-model champions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, dslRuleId, models, selectionCriteria } = body

    if (!name || !dslRuleId || !models || !selectionCriteria) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, dslRuleId, models, selectionCriteria' },
        { status: 400 }
      )
    }

    // Check if DSL rule exists
    const dslRule = await db.dSLRule.findUnique({
      where: { id: dslRuleId }
    })

    if (!dslRule) {
      return NextResponse.json(
        { success: false, error: 'DSL rule not found' },
        { status: 404 }
      )
    }

    // Create multi-model champion
    const multiModelChampion = await db.multiModelChampion.create({
      data: {
        name,
        dslRuleId,
        models: JSON.stringify(models),
        selectionCriteria: JSON.stringify(selectionCriteria),
        activeModel: 0, // Default to first model
        status: 'ACTIVE'
      }
    })

    return NextResponse.json({
      success: true,
      data: multiModelChampion
    })
  } catch (error) {
    console.error('Error creating multi-model champion:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create multi-model champion' },
      { status: 500 }
    )
  }
}

// Test run endpoint
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, type, target, parameters } = body

    if (!name || !type || !target || !parameters) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, type, target, parameters' },
        { status: 400 }
      )
    }

    // Create test run
    const testRun = await db.testRun.create({
      data: {
        name,
        type,
        target,
        parameters: JSON.stringify(parameters),
        status: 'PENDING'
      }
    })

    // Simulate test execution (in real implementation, this would run actual tests)
    setTimeout(async () => {
      const results = {
        passed: Math.random() > 0.3, // 70% pass rate
        duration: Math.floor(Math.random() * 5000) + 1000, // 1-6 seconds
        metrics: {
          accuracy: Math.random() * 0.3 + 0.7, // 0.7-1.0
          fairness: Math.random() * 0.2 + 0.8, // 0.8-1.0
          performance: Math.random() * 0.4 + 0.6 // 0.6-1.0
        }
      }

      await db.testRun.update({
        where: { id: testRun.id },
        data: {
          status: results.passed ? 'COMPLETED' : 'FAILED',
          results: JSON.stringify(results),
          duration: results.duration
        }
      })
    }, 2000) // 2 second delay to simulate test execution

    return NextResponse.json({
      success: true,
      data: testRun
    })
  } catch (error) {
    console.error('Error creating test run:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create test run' },
      { status: 500 }
    )
  }
}

// Model selection endpoint
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { championId, modelIndex } = body

    if (!championId || modelIndex === undefined) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: championId, modelIndex' },
        { status: 400 }
      )
    }

    // Get multi-model champion
    const champion = await db.multiModelChampion.findUnique({
      where: { id: championId }
    })

    if (!champion) {
      return NextResponse.json(
        { success: false, error: 'Multi-model champion not found' },
        { status: 404 }
      )
    }

    // Parse models and selection criteria
    const models = JSON.parse(champion.models)
    const selectionCriteria = JSON.parse(champion.selectionCriteria)

    // Validate model index
    if (modelIndex < 0 || modelIndex >= models.length) {
      return NextResponse.json(
        { success: false, error: 'Invalid model index' },
        { status: 400 }
      )
    }

    // Automatic model selection based on criteria
    const selectedModel = selectBestModel(models, selectionCriteria)

    // Update champion with selected model
    const updatedChampion = await db.multiModelChampion.update({
      where: { id: championId },
      data: {
        activeModel: selectedModel.index
      }
    })

    return NextResponse.json({
      success: true,
      data: {
        champion: updatedChampion,
        selectedModel: selectedModel
      }
    })
  } catch (error) {
    console.error('Error selecting model:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to select model' },
      { status: 500 }
    )
  }
}

function selectBestModel(models: any[], selectionCriteria: any) {
  // Simple model selection based on accuracy and fairness
  let bestIndex = 0
  let bestScore = 0

  models.forEach((model, index) => {
    const accuracy = model.metrics?.accuracy || 0.5
    const fairness = model.metrics?.fairness || 0.5
    
    // Weighted score (adjust weights based on selection criteria)
    const accuracyWeight = selectionCriteria.accuracyWeight || 0.7
    const fairnessWeight = selectionCriteria.fairnessWeight || 0.3
    
    const score = (accuracy * accuracyWeight) + (fairness * fairnessWeight)
    
    if (score > bestScore) {
      bestScore = score
      bestIndex = index
    }
  })

  return {
    index: bestIndex,
    model: models[bestIndex],
    score: bestScore
  }
}