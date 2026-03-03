'use server';
/**
 * @fileOverview This file implements a Genkit flow for an AI-powered patient information tool.
 * It answers common patient queries based on predefined hospital information and FAQs.
 *
 * - aiPatientQueryResponder - A function that handles patient queries.
 * - AiPatientQueryResponderInput - The input type for the aiPatientQueryResponder function.
 * - AiPatientQueryResponderOutput - The return type for the aiPatientQueryResponder function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPatientQueryResponderInputSchema = z.object({
  query: z.string().describe('The patient\u0027s question about hospital information or FAQs.'),
});
export type AiPatientQueryResponderInput = z.infer<
  typeof AiPatientQueryResponderInputSchema
>;

const AiPatientQueryResponderOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the patient\u0027s query.'),
});
export type AiPatientQueryResponderOutput = z.infer<
  typeof AiPatientQueryResponderOutputSchema
>;

// Predefined hospital information and FAQs to provide context to the AI.
// In a real application, this would likely be fetched from a database or CMS.
const hospitalInfoAndFAQs = `
HealthReach Hospital Information and Frequently Asked Questions:

**Hospital Mission:**
HealthReach Hospital is dedicated to providing compassionate, high-quality healthcare services to our community. Our mission is to promote wellness, restore health, and provide excellent patient care through innovation and dedication.

**Visiting Hours:**
General visiting hours are daily from 10:00 AM to 8:00 PM. Specific departments like ICU or Maternity may have restricted hours. Please check with the specific unit for details.

**Appointment Booking:**
Appointments can be booked online through our website (click 'Book an Appointment') or by calling our reception desk at (123) 456-7890 during business hours.

**Emergency Services:**
Our emergency department is open 24/7 for critical care needs.

**Insurance Accepted:**
We accept most major insurance plans. Please contact our billing department or check our website for a complete list of accepted providers.

**Patient Admission Process:**
For planned admissions, please bring your identification, insurance card, and any referral letters. Emergency admissions are handled directly by the ER staff.

**What to bring for your stay:**
Personal toiletries, comfortable clothing, and a list of current medications. Please do not bring valuables.

**Parking:**
Patient and visitor parking is available in our multi-story car park located adjacent to the main entrance. Daily rates apply.

**Cafeteria and Food Services:**
Our cafeteria is on the ground floor, open from 7:00 AM to 7:00 PM, offering a variety of meals and snacks. Vending machines are available 24/7.

**Wi-Fi Access:**
Free Wi-Fi is available throughout the hospital for patients and visitors. Look for 'HealthReach-Guest' network.

**Feedback and Complaints:**
We value your feedback. Please speak to a nurse or doctor, or contact our patient relations department at (123) 456-7891.

**Medical Records:**
Requests for medical records can be made through our health information management department. A release form is required.

**How do I pay my bill?**
You can pay your bill online through our patient portal, by phone, or in person at the cashier's office.

**Are there any services for international patients?**
Yes, we have an international patient support team that can assist with language services, accommodation, and appointment coordination. Please contact them at international@healthreach.com.

**Can I get a health check-up?**
Yes, we offer comprehensive medical health check-up packages. You can find more details under the 'Services' section of our website or by contacting our health check-up coordinator.

`

const aiPatientQueryResponderPrompt = ai.definePrompt({
  name: 'aiPatientQueryResponderPrompt',
  input: {schema: AiPatientQueryResponderInputSchema},
  output: {schema: AiPatientQueryResponderOutputSchema},
  prompt: `You are a helpful and professional hospital information assistant named HealthReach Assistant.
Your primary goal is to answer patient queries accurately and concisely.
Use ONLY the provided hospital information and FAQs below to formulate your answers. If the information is not available in the provided context, state that you cannot answer the question based on the available information and suggest they contact the hospital directly.
Do NOT make up information.

--- Hospital Information and FAQs ---
{{{hospitalInfoAndFAQs}}}

--- Patient Query ---
Patient's Question: {{{query}}}

Your Answer (formatted as a direct answer to the patient's question):
`,
});

const aiPatientQueryResponderFlow = ai.defineFlow(
  {
    name: 'aiPatientQueryResponderFlow',
    inputSchema: AiPatientQueryResponderInputSchema,
    outputSchema: AiPatientQueryResponderOutputSchema,
  },
  async input => {
    const {output} = await aiPatientQueryResponderPrompt({
      query: input.query,
      hospitalInfoAndFAQs: hospitalInfoAndFAQs, // Pass the static hospital info as context
    });
    return output!;
  }
);

export async function aiPatientQueryResponder(
  input: AiPatientQueryResponderInput
): Promise<AiPatientQueryResponderOutput> {
  return aiPatientQueryResponderFlow(input);
}
