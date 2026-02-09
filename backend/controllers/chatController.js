const { pipeline } = require('@huggingface/inference');
const hf = pipeline('text2text-generation');

exports.chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    // Add medical context to the prompt
    const prompt = `Answer this medical question accurately and remind the user to consult healthcare professionals: ${message}`;

    const result = await hf(prompt, {
      model: 'microsoft/GODEL-v1_1-base-seq2seq',
      max_length: 100,
      temperature: 0.7
    });

    res.json({
      message: result[0].generated_text
    });
  } catch (error) {
    res.status(500).json({ message: 'Error processing chat request', error: error.message });
  }
};

exports.analyzeMedicalHistory = async (req, res) => {
  try {
    const { documents } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "Analyze the medical history and provide a summary of key points, trends, and recommendations."
        },
        {
          role: "user",
          content: documents.join('\n')
        }
      ],
      max_tokens: 1000,
      temperature: 0.5
    });

    res.json({
      analysis: completion.choices[0].message.content
    });
  } catch (error) {
    res.status(500).json({ message: 'Error analyzing medical history', error: error.message });
  }
};