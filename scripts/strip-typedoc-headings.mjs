/**
 * Used to replace typedoc headings of level 4 and more by emphasis text.
 * Otherwise, the headings are present in the right navigation and
 * this is too much.
 */

'use strict';

import { visit } from 'unist-util-visit'
import find from 'unist-util-find'

const typedocHeadingsToStrip = {
  'Parameters': true,
  'Returns': true,
  'Type Declaration': true,
  'Type Parameters': true,
  'Inherited from': true,
  'Overrides': true,
  'Get Signature': true,
  'Set Signature': true,
  'Example': true,
  'Throws': true,
  'Deprecated': true,
  'Description': true,
  'Param': true,
  'Todo': true
}

const isTypedocHeadingToStrip = (node) => {
  return node.type === 'heading' && node.children.length == 1 &&
    node.depth >= 4 && typedocHeadingsToStrip[node.children[0].value] 
}

export default function (options) {
  const settings = options || {};

  function transform(node) {
    if (isTypedocHeadingToStrip(node)) {
      node.type = 'emphasis'
    }
    return node;
  }

  function getNode(tree, value) {
    if (typeof value === 'string') {
      return find(tree, {type: 'heading', children: [{value}]});
    }
    if (typeof value === 'number') {
      return tree.children[value];
    }
    return find(tree, value);
  }

  function transformer(tree) {
    visit(tree, n => {
      return transform(n);
    });
  }

  return transformer;
};
