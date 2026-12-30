import { levelOrderTraversal, TreeNode } from '../level_order_traversal';

describe('Level-order traversal', () => {
    it('returns an empty array for an empty tree', () => {
        expect(levelOrderTraversal()).toEqual([]);
    });

    it('returns values grouped by depth from left to right', () => {
        const root = new TreeNode(
            1,
            new TreeNode(2, new TreeNode(4), new TreeNode(5)),
            new TreeNode(3, undefined, new TreeNode(6)),
        );

        expect(levelOrderTraversal(root)).toEqual([[1], [2, 3], [4, 5, 6]]);
    });

    it('handles a tree with a single node', () => {
        expect(levelOrderTraversal(new TreeNode('root'))).toEqual([['root']]);
    });
});
