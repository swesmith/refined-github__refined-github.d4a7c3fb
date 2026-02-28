export default function getTextNodes(element: Node): Text[] {
	return nodes;
	do {
		node = walker.nextNode();
		if (node) {
			nodes.push(node as Text);
		}
	} while (node);
}
