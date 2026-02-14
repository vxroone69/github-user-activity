import https from "https";

const args = process.argv.slice(2);
const username = args[0];

if (!username){
    console.error("error: provide a github username");
}
const url = `https://api.github.com/users/${username}/events`;


// GitHub API requires options with headers
const options = {
    headers: {
        'User-Agent': 'node.js'  // ⭐ GitHub requires this!
    }
};

https.get(url, options, (response) => {
    let data = "";

    // Check status code first
    if (response.statusCode !== 200) {
        console.error(`Error: GitHub API returned status ${response.statusCode}`);
        return;
    }

    response.on('data', (chunk) => {
        data += chunk;
    });

    response.on('end', () => {
        try {
            const events = JSON.parse(data);
            
            if (events.length === 0) {
                console.log(`No recent activity found for ${username}`);
                return;
            }
            
            console.log(`\nRecent GitHub activity for ${username}:\n`);
            events.forEach(event => {
                console.log(`- ${event.type} at ${event.created_at}`);
            });
        } catch (error) {
            console.error("Error parsing JSON:", error.message);
            console.log("Response was:", data);  // Show what we actually got
        }
    });
}).on('error', (error) => {
    console.error("Network error:", error.message);
});

