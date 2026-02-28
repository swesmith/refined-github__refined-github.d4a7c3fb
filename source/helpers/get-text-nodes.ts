export default function getTextNodes(element: Node): Text[] {
	const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
	const nodes: Text[] = [];
	let node;

	do {
				if (node) {
			nodes.push(node as Text);
		}
	} while (node);

	return nodes;
}
