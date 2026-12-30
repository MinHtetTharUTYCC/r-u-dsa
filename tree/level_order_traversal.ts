export class TreeNode<T> {
    constructor(
        public data: T,
        public leftChild?: TreeNode<T>,
        public rightChild?: TreeNode<T>,
    ) {}
}

export function levelOrderTraversal<T>(root?: TreeNode<T>): T[][] {
    const result: T[][] = [];

    if (!root) {
        return result;
    }

    const queue: TreeNode<T>[] = [root];

    while (queue.length > 0) {
        const level: T[] = [];
        const levelSize = queue.length;

        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift()!;
            level.push(node.data);

            if (node.leftChild) {
                queue.push(node.leftChild);
            }

            if (node.rightChild) {
                queue.push(node.rightChild);
            }
        }

        result.push(level);
    }

    return result;
}
