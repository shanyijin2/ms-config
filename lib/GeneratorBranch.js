"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _chalk = _interopRequireDefault(require("chalk"));
var _downloadGitRepo = _interopRequireDefault(require("download-git-repo"));
var _fsExtra = _interopRequireDefault(require("fs-extra"));
var _inquirer = _interopRequireDefault(require("inquirer"));
var _path = _interopRequireDefault(require("path"));
var _util = _interopRequireDefault(require("util"));
var _utils = require("./utils");
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); } // @ts-ignore
// 本身不支持 Promise
// Promise
var _require = require('./http'),
  getReactRepoList = _require.getReactRepoList,
  getVueRepoList = _require.getVueRepoList,
  getReactTagList = _require.getReactTagList,
  getVueTagList = _require.getVueTagList,
  getReactBranchesList = _require.getReactBranchesList,
  getVueBranchesList = _require.getVueBranchesList;
var frames = ['react', 'vue'];
var userSelectedFrame = {
  react: {
    RepoListFn: getReactRepoList,
    TagListFn: getReactTagList,
    BranchesFn: getReactBranchesList
  },
  vue: {
    RepoListFn: getVueRepoList,
    TagListFn: getVueTagList,
    BranchesFn: getVueBranchesList
  }
};
var Generator = exports.default = /*#__PURE__*/function () {
  function Generator(name, targetDir) {
    _classCallCheck(this, Generator);
    this.name = void 0;
    this.targetDir = void 0;
    this.downloadGitRepo = void 0;
    // 目录名称
    this.name = name;
    // 创建位置
    this.targetDir = targetDir;
    // 改造 download-git-repo 支持 promise
    this.downloadGitRepo = _util.default.promisify(_downloadGitRepo.default);
  }
  // 获取开发所用的脚手架
  return _createClass(Generator, [{
    key: "frameFn",
    value: function () {
      var _frameFn = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              return _context.abrupt("return", _inquirer.default.prompt([{
                type: 'list',
                name: 'frame',
                message: '请选择开发脚手架:',
                choices: frames
              }]));
            case 1:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function frameFn() {
        return _frameFn.apply(this, arguments);
      }
      return frameFn;
    }() // 获取用户选择的模板
  }, {
    key: "getRepo",
    value: function () {
      var _getRepo = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(getRepoList) {
        var repoList, repos, _yield$inquirer$promp, repo;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              _context2.next = 2;
              return (0, _utils.wrapLoading)(getRepoList, '获取数据...');
            case 2:
              repoList = _context2.sent;
              if (repoList) {
                _context2.next = 5;
                break;
              }
              return _context2.abrupt("return");
            case 5:
              // 过滤我们需要的模板名称
              /* 模板下载需要name,而获取分支需要id */
              repos = repoList.map(function (item) {
                return {
                  name: item.name,
                  value: {
                    id: item.id,
                    name: item.name
                  }
                };
              }); // 2）用户选择自己新下载的模板名称
              _context2.next = 8;
              return _inquirer.default.prompt({
                name: 'repo',
                type: 'list',
                choices: repos,
                message: '请选择模板'
              });
            case 8:
              _yield$inquirer$promp = _context2.sent;
              repo = _yield$inquirer$promp.repo;
              return _context2.abrupt("return", repo);
            case 11:
            case "end":
              return _context2.stop();
          }
        }, _callee2);
      }));
      function getRepo(_x) {
        return _getRepo.apply(this, arguments);
      }
      return getRepo;
    }() // 获取用户选择的版本
  }, {
    key: "getTag",
    value: function () {
      var _getTag = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(getTagList, repo) {
        var tags, tagsList, _yield$inquirer$promp2, tag;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              _context3.next = 2;
              return (0, _utils.wrapLoading)(getTagList, '获取版本信息...', repo);
            case 2:
              tags = _context3.sent;
              if (tags) {
                _context3.next = 5;
                break;
              }
              return _context3.abrupt("return");
            case 5:
              // 过滤我们需要的 tag 名称
              tagsList = tags.map(function (item) {
                return item.name;
              }); // 2）用户选择自己需要下载的 tag
              _context3.next = 8;
              return _inquirer.default.prompt({
                name: 'tag',
                type: 'list',
                choices: tagsList,
                message: '请选择对应版本'
              });
            case 8:
              _yield$inquirer$promp2 = _context3.sent;
              tag = _yield$inquirer$promp2.tag;
              return _context3.abrupt("return", tag);
            case 11:
            case "end":
              return _context3.stop();
          }
        }, _callee3);
      }));
      function getTag(_x2, _x3) {
        return _getTag.apply(this, arguments);
      }
      return getTag;
    }() // 获取用户选择的版本
  }, {
    key: "getBranches",
    value: function () {
      var _getBranches = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4(getBranchesList, repo) {
        var branches, branchesList, _yield$inquirer$promp3, branch;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              _context4.next = 2;
              return (0, _utils.wrapLoading)(getBranchesList, '获取版本信息...', repo);
            case 2:
              branches = _context4.sent;
              if (branches) {
                _context4.next = 5;
                break;
              }
              return _context4.abrupt("return");
            case 5:
              // 过滤我们需要的 tag 名称
              branchesList = branches.map(function (item) {
                return item.name;
              }); // 2）用户选择自己需要下载的 tag
              _context4.next = 8;
              return _inquirer.default.prompt({
                name: 'branch',
                type: 'list',
                choices: branchesList,
                message: '请选择对应版本'
              });
            case 8:
              _yield$inquirer$promp3 = _context4.sent;
              branch = _yield$inquirer$promp3.branch;
              return _context4.abrupt("return", branch);
            case 11:
            case "end":
              return _context4.stop();
          }
        }, _callee4);
      }));
      function getBranches(_x4, _x5) {
        return _getBranches.apply(this, arguments);
      }
      return getBranches;
    }() // 获取项目名称，描述
  }, {
    key: "inquirerFn",
    value: function () {
      var _inquirerFn = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              return _context5.abrupt("return", _inquirer.default.prompt([{
                type: 'input',
                name: 'projectName',
                message: '请输入项目名称' + _chalk.default.gray('(例: audit)')
              }, {
                type: 'input',
                name: 'projectDescription',
                message: "\u8BF7\u8F93\u5165\u9879\u76EE\u7B80\u4ECB: ".concat(_chalk.default.gray('(例: 审计前管项目)'), ")")
              }]));
            case 1:
            case "end":
              return _context5.stop();
          }
        }, _callee5);
      }));
      function inquirerFn() {
        return _inquirerFn.apply(this, arguments);
      }
      return inquirerFn;
    }() // 下载远程模板
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  }, {
    key: "download",
    value: function () {
      var _download = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6(_repoName, _branch) {
        var _this = this;
        var requestUrl, _yield$this$inquirerF, _yield$this$inquirerF2, projectName, _yield$this$inquirerF3, projectDescription;
        return _regeneratorRuntime().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              // 1）拼接下载地址
              requestUrl = "direct:http://codelab.msxf.com/gc-middleware/gc-kafka-fe.git";
              _context6.next = 3;
              return this.inquirerFn();
            case 3:
              _yield$this$inquirerF = _context6.sent;
              _yield$this$inquirerF2 = _yield$this$inquirerF.projectName;
              projectName = _yield$this$inquirerF2 === void 0 ? '默认名称' : _yield$this$inquirerF2;
              _yield$this$inquirerF3 = _yield$this$inquirerF.projectDescription;
              projectDescription = _yield$this$inquirerF3 === void 0 ? '默认描述' : _yield$this$inquirerF3;
              // 2）调用下载方法
              (0, _utils.wrapLoading)(this.downloadGitRepo,
              // 远程下载方法
              'Waiting for file write...',
              // 加载提示信息
              requestUrl,
              // 参数1: 下载地址
              _path.default.resolve(process.cwd(), this.targetDir),
              // 参数2: 创建位置
              {
                clone: true
              }).then(function () {
                console.log("\r\nSuccessfully created project ".concat(_chalk.default.cyan(_this.name)));
                // 重写package中的name、description等项目信息
                var pkg = process.cwd() + "/".concat(_this.name, "/package.json");
                var content = JSON.parse(_fsExtra.default.readFileSync(pkg, 'utf8'));
                content.name = projectName;
                content.description = projectDescription;
                // 格式化
                var result = JSON.stringify(content, null, 2);
                _fsExtra.default.writeFileSync(pkg, result, 'utf-8');
                console.log('团体云项目建议使用yarn安装依赖\r\n');
              }).catch(function (err) {
                console.log(_chalk.default.red('download template failed'));
                console.log(err);
              });
            case 9:
            case "end":
              return _context6.stop();
          }
        }, _callee6, this);
      }));
      function download(_x6, _x7) {
        return _download.apply(this, arguments);
      }
      return download;
    }() // 核心创建逻辑
  }, {
    key: "create",
    value: function () {
      var _create = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee7() {
        var _yield$this$frameFn, frame, _userSelectedFrame$fr, RepoListFn, BranchesFn, repo, branch;
        return _regeneratorRuntime().wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              _context7.next = 2;
              return this.frameFn();
            case 2:
              _yield$this$frameFn = _context7.sent;
              frame = _yield$this$frameFn.frame;
              // 获取接口
              _userSelectedFrame$fr = userSelectedFrame[frame], RepoListFn = _userSelectedFrame$fr.RepoListFn, BranchesFn = _userSelectedFrame$fr.BranchesFn; // 2）获取模板名称
              _context7.next = 7;
              return this.getRepo(RepoListFn);
            case 7:
              repo = _context7.sent;
              if (!(!repo.id || !repo.name)) {
                _context7.next = 10;
                break;
              }
              return _context7.abrupt("return", console.log(_chalk.default.red('download template failed')));
            case 10:
              _context7.next = 12;
              return this.getBranches(BranchesFn, repo.id);
            case 12:
              branch = _context7.sent;
              if (branch) {
                _context7.next = 15;
                break;
              }
              return _context7.abrupt("return", console.log(_chalk.default.red('download branch failed')));
            case 15:
              _context7.next = 17;
              return this.download(repo.name, branch);
            case 17:
            case "end":
              return _context7.stop();
          }
        }, _callee7, this);
      }));
      function create() {
        return _create.apply(this, arguments);
      }
      return create;
    }()
  }]);
}();