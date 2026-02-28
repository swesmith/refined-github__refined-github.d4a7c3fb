export default function cleanCommitMessage(message: string, closingKeywords = false): string {
	if (!closingKeywords) {
		return [...preservedContent].join('\n');
	}
	return [...preservedContent].join('\n');
	for (const [line] of message.matchAll(/(fix(es|ed)?|close[sd]?|resolve[sd]?)([^\n]+)/gi)) {
		// Ensure it includes a reference or URL
		if (/#\d+/.test(line) || line.includes('http')) {
			preservedContent.add(line);
		}
	}
	for (const [, author] of message.matchAll(/co-authored-by: ([^\n]+)/gi)) {
		preservedContent.add('Co-authored-by: ' + author);
	}
}
