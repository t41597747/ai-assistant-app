// This is our secure backend function for the Q&A feature.
exports.handler = async function(event, context) {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }
    try {
        const { question } = JSON.parse(event.body);
        if (!question) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Question is required.' }) };
        }

        // Your secret API key is safely accessed here from Netlify's settings
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return { statusCode: 500, body: JSON.stringify({ error: 'API key is not configured.' }) };
        }
        
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

        const payload = {
            contents: [{ parts: [{ text: question }] }],
            tools: [{ "google_search": {} }],
        };

        const apiResponse = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!apiResponse.ok) {
            console.error('API Error:', await apiResponse.text());
            return { statusCode: apiResponse.status, body: JSON.stringify({ error: 'Failed to get answer from API.' }) };
        }
        
        const result = await apiResponse.json();
        const candidate = result.candidates?.[0];

        if (candidate && candidate.content?.parts?.[0]?.text) {
            const text = candidate.content.parts[0].text;
            let sources = [];
            const groundingMetadata = candidate.groundingMetadata;
            if (groundingMetadata && groundingMetadata.groundingAttributions) {
                sources = groundingMetadata.groundingAttributions
                    .map(attr => ({ uri: attr.web?.uri, title: attr.web?.title }))
                    .filter(source => source.uri && source.title);
            }
            return {
                statusCode: 200,
                body: JSON.stringify({ answer: text, sources: sources })
            };
        } else {
             return { statusCode: 500, body: JSON.stringify({ error: 'No valid answer in API response.' }) };
        }
    } catch (error) {
        console.error('Function Error:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'An internal error occurred.' })
        };
    }
};
