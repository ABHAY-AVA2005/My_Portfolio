const ALLOWED_EMAIL = 'abhayvarshit2005@gmail.com';
const REPO_OWNER = 'ABHAY-AVA2005';
const REPO_NAME = 'My_Portfolio';
const FILE_PATH = 'public/portfolioData.json';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, password, data } = req.body || {};

  if (!email || email.trim().toLowerCase() !== ALLOWED_EMAIL) {
    return res.status(403).json({ error: 'Unauthorized email' });
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword || password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid admin password' });
  }

  // If no data payload, this is a login verification check
  if (!data) {
    return res.status(200).json({ ok: true });
  }

  const githubToken = process.env.GITHUB_TOKEN;
  if (!githubToken) {
    return res.status(500).json({ error: 'GITHUB_TOKEN is not configured in Vercel environment variables' });
  }

  try {
    const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${FILE_PATH}`;
    const headers = {
      Authorization: `Bearer ${githubToken}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'My_Portfolio-Admin',
    };

    // Get existing file SHA if it exists
    let sha;
    const getRes = await fetch(apiUrl, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    }

    const content = Buffer.from(JSON.stringify(data, null, 2), 'utf-8').toString('base64');

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Update portfolio content via Admin Mode',
        content,
        ...(sha ? { sha } : {}),
      }),
    });

    if (!putRes.ok) {
      const errText = await putRes.text();
      return res.status(putRes.status).json({ error: `GitHub API error: ${errText}` });
    }

    return res.status(200).json({ ok: true, message: 'Published to GitHub! Vercel will redeploy shortly.' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
