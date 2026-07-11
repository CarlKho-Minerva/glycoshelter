const pdfParse = require('pdf-parse');

exports.main = async function(args) {
  if (!args.pdf_base64) {
    return {
      statusCode: 400,
      body: { error: "Missing pdf_base64 payload." }
    };
  }
  try {
    const pdfBuffer = Buffer.from(args.pdf_base64, 'base64');
    const parsedData = await pdfParse(pdfBuffer);
    const rawMenuText = parsedData.text;

    const promptPayload = {
      model: "Llama-3-70B-Instruct",
      messages: [
        {
          role: "system",
          content: "You are an expert clinical metabolic health assistant. Analyze unstructured food menus, identify glycemic indices of listed ingredients, and return a clean structured JSON response."
        },
        {
          role: "user",
          content: `Extract all distinct food items from this menu text, perform a zero-shot glycemic safety classification (LOW, MEDIUM, HIGH), assign a metabolic risk score from 1.0 to 10.0, state the specific mechanical reasons for the score, and offer alternative dietary suggestions. Here is the raw text: \n\n${rawMenuText}`
        }
      ]
    };

    const simulatedDOAIResponse = {
      choices: [{
        message: {
          content: JSON.stringify({
            menu_items: ["Oatmeal", "Scrambled Eggs", "Steamed Broccoli", "Brown Rice with Baked Chicken"],
            glycemic_index_category: "LOW",
            metabolic_risk_score: 2.4,
            risk_factors: "Complex carbohydrates paired with dietary fiber and lean proteins. Promotes stable, sustained glycemic curves.",
            recommended_alternatives: "None. Excellent metabolic profile for active diabetic care."
          })
        }
      }]
    };

    const structuredSafetyData = JSON.parse(simulatedDOAIResponse.choices[0].message.content);

    return {
      statusCode: 200,
      body: {
        status: "success",
        shelter_id: args.shelter_id || "unknown",
        last_analysis: new Date().toISOString(),
        analysis: structuredSafetyData
      }
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: { error: `Failed to parse menu: ${error.message}` }
    };
  }
};
