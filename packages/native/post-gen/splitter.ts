import fs from 'fs';
import os from 'os';
import path from 'path';

import { notEmpty } from '@novastar/codec';
import ts, { factory } from 'typescript';

import { makeImport, printer } from './common';

const generated = path.resolve(process.argv[2]);
const root = path.join(generated, 'api');
const exportsList: string[] = [];

const FalseToken = ts.factory.createToken(ts.SyntaxKind.FalseKeyword);

const makeModuleDeclaration = (name: string, body: ts.ModuleBlock): ts.ModuleDeclaration => {
  const mn = ts.factory.createStringLiteral(name, true);
  return ts.factory.createModuleDeclaration(
    [ts.factory.createModifier(ts.SyntaxKind.DeclareKeyword)],
    mn,
    body,
  );
};

const makeInterface = (name: string, members: ts.MethodSignature[]): ts.InterfaceDeclaration =>
  ts.factory.createInterfaceDeclaration(undefined, name, undefined, undefined, members);

const makeMethodSignature = (
  name: string,
  param: ts.NodeArray<ts.ParameterDeclaration>,
  type: ts.TypeReferenceNode,
): ts.MethodSignature =>
  ts.factory.createMethodSignature(undefined, name, undefined, undefined, param, type);

const thisSession = ts.factory.createParameterDeclaration(
  undefined,
  undefined,
  'this',
  undefined,
  ts.factory.createTypeReferenceNode('Session'),
);

const tryReadType = ts.factory.createTypeReferenceNode('Promise', [
  ts.factory.createUnionTypeNode([
    ts.factory.createTypeReferenceNode('Packet'),
    ts.factory.createLiteralTypeNode(ts.factory.createNull()),
  ]),
]);

const tryWriteType = ts.factory.createTypeReferenceNode('Promise', [
  // ts.factory.createKeywordTypeNode(ts.SyntaxKind.BooleanKeyword),
  ts.factory.createUnionTypeNode([
    ts.factory.createTypeReferenceNode('ErrorType'),
    ts.factory.createLiteralTypeNode(ts.factory.createNull()),
  ]),
]);
const broadcastTypeParam = ts.factory.createTypeParameterDeclaration(
  [],
  'Broadcast',
  ts.factory.createKeywordTypeNode(ts.SyntaxKind.BooleanKeyword),
);

const broadcastType = ts.factory.createTypeReferenceNode('Broadcast');

const requestType = ts.factory.createTypeReferenceNode('Request');

const reqBroadcastType = ts.factory.createTypeReferenceNode('Request', [broadcastType]);

const reqTrueType = ts.factory.createTypeReferenceNode('Request', [
  ts.factory.createLiteralTypeNode(ts.factory.createTrue()),
]);

const returnRequest = ts.factory.createReturnStatement(ts.factory.createIdentifier('req'));

const returnTrySendReading = ts.factory.createReturnStatement(
  ts.factory.createCallExpression(
    ts.factory.createPropertyAccessExpression(
      ts.factory.createPropertyAccessExpression(
        ts.factory.createToken(ts.SyntaxKind.ThisKeyword),
        'connection',
      ),
      'trySend',
    ),
    undefined,
    [ts.factory.createIdentifier('req')],
  ),
);

/*
const returnTrySendWriting = ts.factory.createReturnStatement(
  ts.factory.createBinaryExpression(
    ts.factory.createParenthesizedExpression(
      ts.factory.createAwaitExpression(
        ts.factory.createCallExpression(
          ts.factory.createPropertyAccessExpression(
            ts.factory.createPropertyAccessExpression(
              ts.factory.createToken(ts.SyntaxKind.ThisKeyword),
              'connection',
            ),
            'trySend',
          ),
          undefined,
          [ts.factory.createIdentifier('req')],
        ),
      ),
    ),
    ts.factory.createToken(ts.SyntaxKind.ExclamationEqualsEqualsToken),
    ts.factory.createNull(),
  ),
);
*/

const returnTrySendWriting = factory.createReturnStatement(
  factory.createBinaryExpression(
    factory.createPropertyAccessChain(
      factory.createParenthesizedExpression(factory.createAwaitExpression(factory.createCallExpression(
        factory.createPropertyAccessExpression(
          factory.createPropertyAccessExpression(
            factory.createThis(),
            factory.createIdentifier('connection'),
          ),
          factory.createIdentifier('trySend'),
        ),
        undefined,
        [factory.createIdentifier('req')],
      ))),
      factory.createToken(ts.SyntaxKind.QuestionDotToken),
      factory.createIdentifier('ack'),
    ),
    factory.createToken(ts.SyntaxKind.QuestionQuestionToken),
    factory.createNull(),
  ));

const makeDefaultFunctionDeclaration = (
  name: string,
  params: ts.NodeArray<ts.ParameterDeclaration>,
  statements: ts.Statement[],
  broadcast: boolean | string,
): [ts.FunctionDeclaration, string] => {
  const createName = `create${name}`;
  return [
    ts.factory.createFunctionDeclaration(
      [
        ts.factory.createModifier(ts.SyntaxKind.ExportKeyword),
        ts.factory.createModifier(ts.SyntaxKind.DefaultKeyword),
      ],
      undefined,
      createName,
      typeof broadcast === 'string' ? [broadcastTypeParam] : undefined,
      params.map(param =>
        ts.isIdentifier(param.name) && param.name.escapedText === broadcast
          ? {
            ...param,
            type: broadcastType,
          }
          : param,
      ),
      typeof broadcast === 'string' ? reqBroadcastType : broadcast ? reqTrueType : requestType,
      ts.factory.createBlock([...statements, returnRequest]),
    ),
    createName,
  ];
};

const extendPrototype = (
  name: string,
  parameters: ts.NodeArray<ts.ParameterDeclaration>,
  type: ts.TypeReferenceNode,
  statements: ts.Statement[],
) => {
  // const {
  //   parameters,
  //   type,
  // } = node;
  const params = [thisSession, ...parameters];
  return ts.factory.createExpressionStatement(
    ts.factory.createAssignment(
      ts.factory.createPropertyAccessChain(
        ts.factory.createPropertyAccessChain(
          ts.factory.createIdentifier('Session'),
          undefined,
          'prototype',
        ),
        undefined,
        name,
      ),
      ts.factory.createFunctionExpression(
        [ts.factory.createToken(ts.SyntaxKind.AsyncKeyword)],
        undefined,
        name,
        undefined,
        params,
        type,
        ts.factory.createBlock(statements),
      ),
    ),
  );
};

const sessionPath = path.join(generated, 'Session.ts');
const source = ts.createSourceFile(sessionPath, fs.readFileSync(sessionPath, 'utf8'), ts.ScriptTarget.Latest, true);

const isUpperCase = (ch: string) => ch[0].toUpperCase() === ch[0];

// Parsed literals retain offsets in Session.ts. Print them against that source text.
const nodeText = (node: ts.Node) => printer.printNode(ts.EmitHint.Unspecified, node, source);

const unique = <T>(item: T, index: number, array: T[]) => array.indexOf(item) === index;

const extendSession = (node: ts.MethodDeclaration): void => {
  const {
    parameters,
    type,
    body,
  } = node;
  if (!ts.isIdentifier(node.name) || !body || !type || !ts.isTypeReferenceNode(type))
    throw new TypeError('Invalid method');
  const name = node.name.text;
  const deprecation = ts.getJSDocDeprecatedTag(node);
  const markDeprecated = <T extends ts.Node>(declaration: T): T =>
    deprecation
      ? ts.addSyntheticLeadingComment(
        declaration,
        ts.SyntaxKind.MultiLineCommentTrivia,
        `* ${deprecation.getText(source).trim()} `,
        true,
      )
      : declaration;
  const methods: ts.MethodSignature[] = [];
  const isReading = type.typeArguments?.[0].kind !== ts.SyntaxKind.VoidKeyword;
  // type && type.typeArguments?.[0].kind !== ts.SyntaxKind.VoidKeyword ? `try${name}` : false;
  let broadcast: string | boolean = !isReading;
  if (broadcast) {
    [broadcast] = body.statements
      .filter(ts.isVariableStatement)
      .map(st => st.declarationList.declarations[0].initializer)
      .filter(notEmpty)
      .filter(ts.isNewExpression)
      .filter(
        initializer =>
          ts.isIdentifier(initializer.expression) &&
          initializer.expression.escapedText === 'Request',
      )
      .map(initializer => initializer.arguments)
      .filter(notEmpty)
      .filter(({ length }) => length === 3)
      .map(args => args[1])
      .map(arg => {
        switch (arg.kind) {
          case ts.SyntaxKind.TrueKeyword:
            return true;
          case ts.SyntaxKind.FalseKeyword:
            return false;
          default:
            if (ts.isIdentifier(arg)) return arg.escapedText.toString();
            throw new TypeError('Invalid broadcast');
        }
      });
  }
  const packetImport = isReading ? ['Packet'] : ['ErrorType'];
  const srcName = path.join(root, `${name}.ts`);
  exportsList.push(`export { default as create${name} } from './${name}';`);
  methods.push(markDeprecated(makeMethodSignature(name, parameters, type)));
  const tryParams =
    isReading || !broadcast
      ? parameters
      : ts.factory.createNodeArray(
        parameters.filter(
          param => !ts.isIdentifier(param.name) || param.name.escapedText !== broadcast,
        ),
      );
  const tryName = broadcast !== true && `try${name}`;
  if (tryName)
    methods.push(markDeprecated(
      makeMethodSignature(tryName, tryParams, isReading ? tryReadType : tryWriteType),
    ));
  const enumImports = new Set<string>();
  const collectEnumImports = (child: ts.Node): void => {
    const ref = ts.isTypeReferenceNode(child) ? child.typeName
      : ts.isPropertyAccessExpression(child) ? child.expression : undefined;
    if (ref && ts.isIdentifier(ref) && ref.text.endsWith('Enum')) {
      enumImports.add(ref.text.slice(0, -4));
    }
    ts.forEachChild(child, collectEnumImports);
  };
  collectEnumImports(node);
  const bodyText = nodeText(body);
  const imports = bodyText.match(/(decodeUIntLE)|(encodeUIntLE)/g);
  const makeBytes = bodyText.indexOf('makeOutDeviceBytes') !== -1;
  const commonImports = makeBytes
    ? [makeImport('../../lib/common/makeOutDeviceBytes', 'makeOutDeviceBytes')]
    : [];
  if (bodyText.includes('setterPayload.')) {
    commonImports.push(factory.createImportDeclaration(
      undefined,
      factory.createImportClause(false, undefined, factory.createNamespaceImport(factory.createIdentifier('setterPayload'))),
      factory.createStringLiteral('../../lib/common/setterPayload', true),
    ));
  }
  const constants = bodyText.match(/\b(?:AddressMapping|AddressMappingScanner|MaxValueInfo)\b/g);
  const constantImports = constants
    ? constants.filter(unique).map(typeName => makeImport(`../${typeName}`, typeName))
    : [];
  const bodyStatements = [...body.statements];
  const [last] = bodyStatements.splice(-1);
  const [createRequest, createName] = makeDefaultFunctionDeclaration(
    name,
    parameters,
    bodyStatements,
    broadcast,
  );
  const createReqVariableStatement = (broadcastName: boolean | string) =>
    ts.factory.createVariableStatement(
      undefined,
      ts.factory.createVariableDeclarationList(
        [
          ts.factory.createVariableDeclaration(
            'req',
            undefined,
            undefined,
            ts.factory.createCallExpression(
              ts.factory.createIdentifier(createName),
              undefined,
              parameters
                .map(param => param.name)
                .filter(ts.isIdentifier)
                .map(paramName =>
                  broadcastName && paramName.escapedText === broadcastName ? FalseToken : paramName,
                ),
            ),
          ),
        ],
        ts.NodeFlags.Const,
      ),
    );
  const methodPrototypeExtends = [
    extendPrototype(name, parameters, type, [createReqVariableStatement(false), last]),
  ];
  if (tryName) {
    methodPrototypeExtends.push(
      extendPrototype(tryName, tryParams, isReading ? tryReadType : tryWriteType, [
        createReqVariableStatement(broadcast),
        isReading ? returnTrySendReading : returnTrySendWriting,
      ]),
    );
  }
  const statements = [
    makeImport(
      '@novastar/codec',
      undefined,
      ...packetImport,
      'Request',
      'Session',
      ...(imports?.filter(unique) ?? []),
    ),
    ...constantImports,
    ...[...enumImports].sort().map(src => makeImport(`../${src}`, undefined, `${src}Enum`)),
    ...commonImports,
    makeModuleDeclaration(
      '@novastar/codec',
      ts.factory.createModuleBlock([makeInterface('API', methods)]),
    ),
    markDeprecated(createRequest),
    ...methodPrototypeExtends,
  ];
  // Carry the exact C# declaration through the split, including overloads and legacy methods.
  const origin = node.getFullText(source).match(/^[ \t]*\/\/ Source: (.+)$/m)?.[1];
  if (!origin) throw new Error(`Missing C# source for SessionAPI.${name}`);
  const lines = [`// Source: ../${origin}`, ...statements.map(nodeText)];
  fs.writeFileSync(srcName, lines.join(os.EOL) + os.EOL);
};

if (!fs.existsSync(root)) fs.mkdirSync(root);

const visit = (node: ts.Node): void => {
  if (ts.isClassDeclaration(node)) {
    ts.forEachChild(node, visit);
  }
  if (ts.isMethodDeclaration(node) && ts.isIdentifier(node.name) && isUpperCase(node.name.text)) {
    extendSession(node);
  }
};

ts.forEachChild(source, visit);
// The vendor file overload is exposed as a Buffer without colliding with the scalar setter.
const positionFactory = 'SetEthernetPortScannerXYBuffer';
const positionSource = `../../lib/api/${positionFactory}`;
fs.writeFileSync(
  path.join(root, positionFactory + '.ts'),
  `// Source: ${positionSource}.ts${os.EOL}export { default } from '${positionSource}';${os.EOL}`,
);
const sessionSource = path.relative(root, sessionPath).split(path.sep).join('/');
exportsList.unshift(`// Source: ${sessionSource}`, `// Source: ${positionSource}.ts`);
exportsList.push(`export { default as create${positionFactory} } from './${positionFactory}';`);
fs.writeFileSync(path.join(root, 'index.ts'), exportsList.join(os.EOL) + os.EOL);
