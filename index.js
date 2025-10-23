const functions = require('firebase-functions/v2/https');
const { onRequest } = functions;
const { Configuration, OpenAIApi } = require('openai');

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

exports.gerarRespostaIA = onRequest(async (req, res) => {
  const pergunta = req.body.pergunta;
  if (!pergunta) {
    res.status(400).send({ error: 'Pergunta não fornecida.' });
    return;
  }

  try {
    const completion = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{ role: 'user', content: pergunta }],
    });
    res.send({ resposta: completion.data.choices[0].message.content });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});
