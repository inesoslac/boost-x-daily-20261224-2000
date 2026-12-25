import * as fs from 'node:fs';
import * as path from 'node:path';
import * as process from 'node:process';

/**
 * Validates the structure and content of the POSTS.json data.
 */
function validatePosts(data: any): string[] {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new Error('Invalid JSON format: root must be an object');
  }

  const posts = data.posts;
  if (!Array.isArray(posts)) {
    throw new Error('Missing or invalid "posts" key: must be an array');
  }

  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`Invalid number of posts: expected 1-4, got ${posts.length}`);
  }

  const postRegex = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;
  const seen = new Set<string>();

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    if (typeof post !== 'string') {
      throw new Error(`Post at index ${i} is not a string`);
    }
    if (!postRegex.test(post)) {
      throw new Error(`Post at index ${i} does not match the required format: ${post}`);
    }
    if (seen.has(post)) {
      throw new Error(`Duplicate post address found: ${post}`);
    }
    seen.add(post);
  }

  return posts;
}

function main() {
  try {
    const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
    const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
    const inputPath = path.join(botDir, 'POSTS.json');
    const outputPath = path.join(outputDir, 'POSTS.json');

    if (!fs.existsSync(inputPath)) {
      console.error(`Error: POSTS.json not found at ${inputPath}`);
      process.exit(1);
    }

    const rawData = fs.readFileSync(inputPath, 'utf8');
    let jsonData: any;

    try {
      jsonData = JSON.parse(rawData);
    } catch (e) {
      console.error('Error: POSTS.json is not valid JSON');
      process.exit(1);
    }

    const validatedPosts = validatePosts(jsonData);

    // Create output directory if it doesn't exist
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(outputPath, JSON.stringify(jsonData, null, 2));

    console.log(`Success: Validated ${validatedPosts.length} posts.`);
    console.log('Validated post addresses:');
    for (const post of validatedPosts) {
      console.log(post);
    }
    console.log(`File copied from ${inputPath} to ${outputPath}`);
    process.exit(0);
  } catch (error: any) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

main();
