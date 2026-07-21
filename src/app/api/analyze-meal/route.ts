import { GoogleGenAI, Type } from '@google/genai'
import { NextRequest, NextResponse } from 'next/server'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! })

const MODEL = 'gemini-3.5-flash-lite'

const nutritionSchema = {
  type: Type.OBJECT,
  properties: {
    nutritionalInformation: {
      type: Type.OBJECT,
      properties: {
        calories: {
          type: Type.OBJECT,
          properties: { estimate: { type: Type.NUMBER } },
          required: ['estimate'],
        },
        protein: {
          type: Type.OBJECT,
          properties: { estimate: { type: Type.NUMBER } },
          required: ['estimate'],
        },
        carbohydrates: {
          type: Type.OBJECT,
          properties: { estimate: { type: Type.NUMBER } },
          required: ['estimate'],
        },
        fat: {
          type: Type.OBJECT,
          properties: { estimate: { type: Type.NUMBER } },
          required: ['estimate'],
        },
      },
      required: ['calories', 'protein', 'carbohydrates', 'fat'],
    },
  },
  required: ['nutritionalInformation'],
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not set' },
        { status: 500 }
      )
    }
    const { description } = await req.json()

    if (!description) {
      return NextResponse.json(
        { error: 'Meal description is required' },
        { status: 400 }
      )
    }

    const prompt = `
      Analyze the nutritional content of the following meal description.
      Provide the estimated calories, protein, carbohydrates, and fat.
      Use the USDA database as a reference for your calculations to ensure accuracy.

      Meal: "${description}"
    `

    let attempt = 0
    const maxRetries = 3
    let text: string | undefined

    while (attempt < maxRetries) {
      try {
        const result = await ai.models.generateContent({
          model: MODEL,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: nutritionSchema,
          },
        })
        text = result.text
        break
      } catch (e) {
        const error = e as Error
        if (error.message.includes('503') && attempt < maxRetries - 1) {
          attempt++
          await new Promise((resolve) => setTimeout(resolve, 1000 * attempt))
        } else {
          throw error
        }
      }
    }

    if (!text) {
      throw new Error('No response text from AI');
    }

    const data = JSON.parse(text);

    return NextResponse.json(data)
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: 'Failed to analyze meal', details: (error as Error).message },
      { status: 500 }
    )
  }
}
