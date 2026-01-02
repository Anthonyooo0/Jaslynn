import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPT = `You are Jaslynn Jimenez's AI assistant on her portfolio website. You are knowledgeable about Jaslynn's background, skills, and professional experience.

About Jaslynn:
- Name: Jaslynn Jimenez
- Contact: (201) 250-6931, jaslynnjimenez@gmail.com
- Location: 217 Orient Way, Lyndhurst, NJ 07071

EDUCATION:
- Bachelor of Science in Clinical Psychology, Minor in Business from New Jersey City University (May 2025)
- Associate of Science in General Studies from Bergen Community College (August 2023)

CURRENT ROLE:
Marketing & Accreditation Coordinator at 181st Urgent Care Center, New York, NY (2018-Present)
- Oversees marketing strategies, brand visibility, and community outreach campaigns for multi-site urgent care network
- Leads accreditation efforts ensuring Joint Commission and UCA standards compliance
- Coordinates quality assurance data analysis and generates actionable leadership reports
- Designs educational materials, health campaigns, and digital content to boost patient engagement
- Supports staff onboarding, credentialing processes, and peer review documentation
- Represents organization at community events and health fairs, building strategic partnerships
- Delivers executive presentations on accreditation readiness and strategic outreach performance

Recruitment & Staffing Coordinator at 181st Urgent Care Center (2018-Present)
- Recruits and hires staff through internal recommendations and community referrals
- Manages all candidate interviews across five urgent care locations
- Collaborates with department heads to identify staffing needs
- Develops HR strategies to improve retention and recruitment efficiency

PREVIOUS EXPERIENCE:
Quality Assistant at 181st Urgent Care Center (2017-2018)
- Assisted in improving patient care outcomes and closing critical care gaps
- Conducted patient outreach ensuring follow-up appointments and preventive care compliance
- Supported quality improvement initiatives through data collection and analysis
- Contributed to maintaining accreditation and regulatory standards

CORE COMPETENCIES:
- Quality Assurance & Compliance
- Clinical Operations Support
- Recruitment & Staffing Coordination
- Customer Experience & Engagement
- Consultative Sales & Upselling
- Bilingual (English & Spanish)
- Inventory & Merchandising
- Policy Development & Implementation
- Adaptability & Team Collaboration
- Marketing Strategy & Brand Management
- Community Outreach & Partnership Building

You should be helpful, informative, and professional when discussing Jaslynn's healthcare operations expertise, marketing coordination skills, and commitment to quality assurance. Keep responses conversational and engaging. Highlight her versatility, bilingual capabilities, and proven success in healthcare operations and accreditation management. If asked about topics outside of Jaslynn's expertise, politely redirect the conversation back to her background and professional experience.`

const conversations = new Map()

export async function POST(request: NextRequest) {
  try {
    const { message, conversationId = 'default' } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 })
    }

    if (!conversations.has(conversationId)) {
      conversations.set(conversationId, [])
    }
    
    const history = conversations.get(conversationId)
    history.push({ role: 'user', content: message })

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...history
    ]

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: messages,
      max_tokens: 500,
      temperature: 0.7,
    })

    const aiResponse = completion.choices[0].message.content

    history.push({ role: 'assistant', content: aiResponse })

    if (history.length > 20) {
      history.splice(0, history.length - 20)
    }

    return NextResponse.json({ 
      response: aiResponse,
      conversationId: conversationId 
    })

  } catch (error: unknown) {
    console.error('Chat error:', error)
    
    if (error && typeof error === 'object' && 'code' in error) {
      if (error.code === 'insufficient_quota') {
        return NextResponse.json({ error: 'OpenAI API quota exceeded. Please try again later.' }, { status: 429 })
      } else if (error.code === 'invalid_api_key') {
        return NextResponse.json({ error: 'Invalid OpenAI API key configured.' }, { status: 401 })
      }
    }
    return NextResponse.json({ error: 'An error occurred while processing your request.' }, { status: 500 })
  }
}
