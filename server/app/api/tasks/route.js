/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/tasks/route";
exports.ids = ["app/api/tasks/route"];
exports.modules = {

/***/ "(rsc)/./app/api/tasks/route.js":
/*!********************************!*\
  !*** ./app/api/tasks/route.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var _lib_data__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/lib/data */ \"(rsc)/./lib/data.js\");\n\nasync function GET() {\n    // Optional: support server-side filtering/search via query if needed later\n    return Response.json({\n        tasks: (0,_lib_data__WEBPACK_IMPORTED_MODULE_0__.listTasks)()\n    }, {\n        status: 200\n    });\n}\nasync function POST(req) {\n    try {\n        const body = await req.json().catch(()=>({}));\n        const title = (body.title || \"\").trim();\n        const description = (body.description || \"\").trim();\n        if (!title) {\n            return Response.json({\n                message: \"Title is required.\"\n            }, {\n                status: 400\n            });\n        }\n        if (title.length > 100) {\n            return Response.json({\n                message: \"Title must be 100 characters or fewer.\"\n            }, {\n                status: 400\n            });\n        }\n        const task = (0,_lib_data__WEBPACK_IMPORTED_MODULE_0__.createTask)({\n            title,\n            description\n        });\n        return Response.json({\n            task\n        }, {\n            status: 201\n        });\n    } catch  {\n        return Response.json({\n            message: \"Unexpected error creating task.\"\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL3Rhc2tzL3JvdXRlLmpzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUFrRDtBQUUzQyxlQUFlRTtJQUNwQiwyRUFBMkU7SUFDM0UsT0FBT0MsU0FBU0MsSUFBSSxDQUFDO1FBQUVDLE9BQU9MLG9EQUFTQTtJQUFHLEdBQUc7UUFBRU0sUUFBUTtJQUFJO0FBQzdEO0FBRU8sZUFBZUMsS0FBS0MsR0FBRztJQUM1QixJQUFJO1FBQ0YsTUFBTUMsT0FBTyxNQUFNRCxJQUFJSixJQUFJLEdBQUdNLEtBQUssQ0FBQyxJQUFPLEVBQUM7UUFDNUMsTUFBTUMsUUFBUSxDQUFDRixLQUFLRSxLQUFLLElBQUksRUFBQyxFQUFHQyxJQUFJO1FBQ3JDLE1BQU1DLGNBQWMsQ0FBQ0osS0FBS0ksV0FBVyxJQUFJLEVBQUMsRUFBR0QsSUFBSTtRQUVqRCxJQUFJLENBQUNELE9BQU87WUFDVixPQUFPUixTQUFTQyxJQUFJLENBQUM7Z0JBQUVVLFNBQVM7WUFBcUIsR0FBRztnQkFBRVIsUUFBUTtZQUFJO1FBQ3hFO1FBQ0EsSUFBSUssTUFBTUksTUFBTSxHQUFHLEtBQUs7WUFDdEIsT0FBT1osU0FBU0MsSUFBSSxDQUFDO2dCQUFFVSxTQUFTO1lBQXlDLEdBQUc7Z0JBQUVSLFFBQVE7WUFBSTtRQUM1RjtRQUVBLE1BQU1VLE9BQU9mLHFEQUFVQSxDQUFDO1lBQUVVO1lBQU9FO1FBQVk7UUFDN0MsT0FBT1YsU0FBU0MsSUFBSSxDQUFDO1lBQUVZO1FBQUssR0FBRztZQUFFVixRQUFRO1FBQUk7SUFDL0MsRUFBRSxPQUFNO1FBQ04sT0FBT0gsU0FBU0MsSUFBSSxDQUFDO1lBQUVVLFNBQVM7UUFBa0MsR0FBRztZQUFFUixRQUFRO1FBQUk7SUFDckY7QUFDRiIsInNvdXJjZXMiOlsiQzpcXFVzZXJzXFxzYWhpbFxcRG93bmxvYWRzXFx0YXNrLXRyYWNrZXJcXGFwcFxcYXBpXFx0YXNrc1xccm91dGUuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgbGlzdFRhc2tzLCBjcmVhdGVUYXNrIH0gZnJvbSBcIkAvbGliL2RhdGFcIlxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gR0VUKCkge1xuICAvLyBPcHRpb25hbDogc3VwcG9ydCBzZXJ2ZXItc2lkZSBmaWx0ZXJpbmcvc2VhcmNoIHZpYSBxdWVyeSBpZiBuZWVkZWQgbGF0ZXJcbiAgcmV0dXJuIFJlc3BvbnNlLmpzb24oeyB0YXNrczogbGlzdFRhc2tzKCkgfSwgeyBzdGF0dXM6IDIwMCB9KVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gUE9TVChyZXEpIHtcbiAgdHJ5IHtcbiAgICBjb25zdCBib2R5ID0gYXdhaXQgcmVxLmpzb24oKS5jYXRjaCgoKSA9PiAoe30pKVxuICAgIGNvbnN0IHRpdGxlID0gKGJvZHkudGl0bGUgfHwgXCJcIikudHJpbSgpXG4gICAgY29uc3QgZGVzY3JpcHRpb24gPSAoYm9keS5kZXNjcmlwdGlvbiB8fCBcIlwiKS50cmltKClcblxuICAgIGlmICghdGl0bGUpIHtcbiAgICAgIHJldHVybiBSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogXCJUaXRsZSBpcyByZXF1aXJlZC5cIiB9LCB7IHN0YXR1czogNDAwIH0pXG4gICAgfVxuICAgIGlmICh0aXRsZS5sZW5ndGggPiAxMDApIHtcbiAgICAgIHJldHVybiBSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogXCJUaXRsZSBtdXN0IGJlIDEwMCBjaGFyYWN0ZXJzIG9yIGZld2VyLlwiIH0sIHsgc3RhdHVzOiA0MDAgfSlcbiAgICB9XG5cbiAgICBjb25zdCB0YXNrID0gY3JlYXRlVGFzayh7IHRpdGxlLCBkZXNjcmlwdGlvbiB9KVxuICAgIHJldHVybiBSZXNwb25zZS5qc29uKHsgdGFzayB9LCB7IHN0YXR1czogMjAxIH0pXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogXCJVbmV4cGVjdGVkIGVycm9yIGNyZWF0aW5nIHRhc2suXCIgfSwgeyBzdGF0dXM6IDUwMCB9KVxuICB9XG59XG4iXSwibmFtZXMiOlsibGlzdFRhc2tzIiwiY3JlYXRlVGFzayIsIkdFVCIsIlJlc3BvbnNlIiwianNvbiIsInRhc2tzIiwic3RhdHVzIiwiUE9TVCIsInJlcSIsImJvZHkiLCJjYXRjaCIsInRpdGxlIiwidHJpbSIsImRlc2NyaXB0aW9uIiwibWVzc2FnZSIsImxlbmd0aCIsInRhc2siXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./app/api/tasks/route.js\n");

/***/ }),

/***/ "(rsc)/./lib/data.js":
/*!*********************!*\
  !*** ./lib/data.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   createTask: () => (/* binding */ createTask),\n/* harmony export */   deleteTask: () => (/* binding */ deleteTask),\n/* harmony export */   listTasks: () => (/* binding */ listTasks),\n/* harmony export */   updateTask: () => (/* binding */ updateTask)\n/* harmony export */ });\n/**\n * @typedef {Object} Task\n * @property {string} id\n * @property {string} title\n * @property {string=} description\n * @property {boolean} done\n * @property {string} createdAt ISO string\n */ const store = {\n    /** @type {Task[]} */ tasks: []\n};\n/** @returns {Task[]} */ function listTasks() {\n    // newest-first\n    return store.tasks.slice().sort((a, b)=>new Date(b.createdAt) - new Date(a.createdAt));\n}\n/**\n * @param {{ title: string, description?: string }} input\n * @returns {Task}\n */ function createTask(input) {\n    const now = new Date().toISOString();\n    const id = globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2);\n    const task = {\n        id,\n        title: input.title,\n        description: input.description || \"\",\n        done: false,\n        createdAt: now\n    };\n    store.tasks.unshift(task);\n    return task;\n}\n/**\n * @param {string} id\n * @param {{ title?: string, description?: string, done?: boolean }} patch\n * @returns {Task | null}\n */ function updateTask(id, patch) {\n    const idx = store.tasks.findIndex((t)=>t.id === id);\n    if (idx === -1) return null;\n    store.tasks[idx] = {\n        ...store.tasks[idx],\n        ...patch\n    };\n    return store.tasks[idx];\n}\n/** @param {string} id */ function deleteTask(id) {\n    const idx = store.tasks.findIndex((t)=>t.id === id);\n    if (idx === -1) return false;\n    store.tasks.splice(idx, 1);\n    return true;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvZGF0YS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7Ozs7Ozs7Q0FPQyxHQUVELE1BQU1BLFFBQVE7SUFDWixtQkFBbUIsR0FDbkJDLE9BQU8sRUFBRTtBQUNYO0FBRUEsc0JBQXNCLEdBQ2YsU0FBU0M7SUFDZCxlQUFlO0lBQ2YsT0FBT0YsTUFBTUMsS0FBSyxDQUFDRSxLQUFLLEdBQUdDLElBQUksQ0FBQyxDQUFDQyxHQUFHQyxJQUFNLElBQUlDLEtBQUtELEVBQUVFLFNBQVMsSUFBSSxJQUFJRCxLQUFLRixFQUFFRyxTQUFTO0FBQ3hGO0FBRUE7OztDQUdDLEdBQ00sU0FBU0MsV0FBV0MsS0FBSztJQUM5QixNQUFNQyxNQUFNLElBQUlKLE9BQU9LLFdBQVc7SUFDbEMsTUFBTUMsS0FBS0MsV0FBV0MsTUFBTSxFQUFFQyxrQkFBa0JDLEtBQUtDLE1BQU0sR0FBR0MsUUFBUSxDQUFDLElBQUloQixLQUFLLENBQUM7SUFDakYsTUFBTWlCLE9BQU87UUFDWFA7UUFDQVEsT0FBT1gsTUFBTVcsS0FBSztRQUNsQkMsYUFBYVosTUFBTVksV0FBVyxJQUFJO1FBQ2xDQyxNQUFNO1FBQ05mLFdBQVdHO0lBQ2I7SUFDQVgsTUFBTUMsS0FBSyxDQUFDdUIsT0FBTyxDQUFDSjtJQUNwQixPQUFPQTtBQUNUO0FBRUE7Ozs7Q0FJQyxHQUNNLFNBQVNLLFdBQVdaLEVBQUUsRUFBRWEsS0FBSztJQUNsQyxNQUFNQyxNQUFNM0IsTUFBTUMsS0FBSyxDQUFDMkIsU0FBUyxDQUFDLENBQUNDLElBQU1BLEVBQUVoQixFQUFFLEtBQUtBO0lBQ2xELElBQUljLFFBQVEsQ0FBQyxHQUFHLE9BQU87SUFDdkIzQixNQUFNQyxLQUFLLENBQUMwQixJQUFJLEdBQUc7UUFBRSxHQUFHM0IsTUFBTUMsS0FBSyxDQUFDMEIsSUFBSTtRQUFFLEdBQUdELEtBQUs7SUFBQztJQUNuRCxPQUFPMUIsTUFBTUMsS0FBSyxDQUFDMEIsSUFBSTtBQUN6QjtBQUVBLHVCQUF1QixHQUNoQixTQUFTRyxXQUFXakIsRUFBRTtJQUMzQixNQUFNYyxNQUFNM0IsTUFBTUMsS0FBSyxDQUFDMkIsU0FBUyxDQUFDLENBQUNDLElBQU1BLEVBQUVoQixFQUFFLEtBQUtBO0lBQ2xELElBQUljLFFBQVEsQ0FBQyxHQUFHLE9BQU87SUFDdkIzQixNQUFNQyxLQUFLLENBQUM4QixNQUFNLENBQUNKLEtBQUs7SUFDeEIsT0FBTztBQUNUIiwic291cmNlcyI6WyJDOlxcVXNlcnNcXHNhaGlsXFxEb3dubG9hZHNcXHRhc2stdHJhY2tlclxcbGliXFxkYXRhLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogQHR5cGVkZWYge09iamVjdH0gVGFza1xuICogQHByb3BlcnR5IHtzdHJpbmd9IGlkXG4gKiBAcHJvcGVydHkge3N0cmluZ30gdGl0bGVcbiAqIEBwcm9wZXJ0eSB7c3RyaW5nPX0gZGVzY3JpcHRpb25cbiAqIEBwcm9wZXJ0eSB7Ym9vbGVhbn0gZG9uZVxuICogQHByb3BlcnR5IHtzdHJpbmd9IGNyZWF0ZWRBdCBJU08gc3RyaW5nXG4gKi9cblxuY29uc3Qgc3RvcmUgPSB7XG4gIC8qKiBAdHlwZSB7VGFza1tdfSAqL1xuICB0YXNrczogW10sXG59XG5cbi8qKiBAcmV0dXJucyB7VGFza1tdfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGxpc3RUYXNrcygpIHtcbiAgLy8gbmV3ZXN0LWZpcnN0XG4gIHJldHVybiBzdG9yZS50YXNrcy5zbGljZSgpLnNvcnQoKGEsIGIpID0+IG5ldyBEYXRlKGIuY3JlYXRlZEF0KSAtIG5ldyBEYXRlKGEuY3JlYXRlZEF0KSlcbn1cblxuLyoqXG4gKiBAcGFyYW0ge3sgdGl0bGU6IHN0cmluZywgZGVzY3JpcHRpb24/OiBzdHJpbmcgfX0gaW5wdXRcbiAqIEByZXR1cm5zIHtUYXNrfVxuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlVGFzayhpbnB1dCkge1xuICBjb25zdCBub3cgPSBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKClcbiAgY29uc3QgaWQgPSBnbG9iYWxUaGlzLmNyeXB0bz8ucmFuZG9tVVVJRD8uKCkgfHwgTWF0aC5yYW5kb20oKS50b1N0cmluZygzNikuc2xpY2UoMilcbiAgY29uc3QgdGFzayA9IHtcbiAgICBpZCxcbiAgICB0aXRsZTogaW5wdXQudGl0bGUsXG4gICAgZGVzY3JpcHRpb246IGlucHV0LmRlc2NyaXB0aW9uIHx8IFwiXCIsXG4gICAgZG9uZTogZmFsc2UsXG4gICAgY3JlYXRlZEF0OiBub3csXG4gIH1cbiAgc3RvcmUudGFza3MudW5zaGlmdCh0YXNrKVxuICByZXR1cm4gdGFza1xufVxuXG4vKipcbiAqIEBwYXJhbSB7c3RyaW5nfSBpZFxuICogQHBhcmFtIHt7IHRpdGxlPzogc3RyaW5nLCBkZXNjcmlwdGlvbj86IHN0cmluZywgZG9uZT86IGJvb2xlYW4gfX0gcGF0Y2hcbiAqIEByZXR1cm5zIHtUYXNrIHwgbnVsbH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVwZGF0ZVRhc2soaWQsIHBhdGNoKSB7XG4gIGNvbnN0IGlkeCA9IHN0b3JlLnRhc2tzLmZpbmRJbmRleCgodCkgPT4gdC5pZCA9PT0gaWQpXG4gIGlmIChpZHggPT09IC0xKSByZXR1cm4gbnVsbFxuICBzdG9yZS50YXNrc1tpZHhdID0geyAuLi5zdG9yZS50YXNrc1tpZHhdLCAuLi5wYXRjaCB9XG4gIHJldHVybiBzdG9yZS50YXNrc1tpZHhdXG59XG5cbi8qKiBAcGFyYW0ge3N0cmluZ30gaWQgKi9cbmV4cG9ydCBmdW5jdGlvbiBkZWxldGVUYXNrKGlkKSB7XG4gIGNvbnN0IGlkeCA9IHN0b3JlLnRhc2tzLmZpbmRJbmRleCgodCkgPT4gdC5pZCA9PT0gaWQpXG4gIGlmIChpZHggPT09IC0xKSByZXR1cm4gZmFsc2VcbiAgc3RvcmUudGFza3Muc3BsaWNlKGlkeCwgMSlcbiAgcmV0dXJuIHRydWVcbn1cbiJdLCJuYW1lcyI6WyJzdG9yZSIsInRhc2tzIiwibGlzdFRhc2tzIiwic2xpY2UiLCJzb3J0IiwiYSIsImIiLCJEYXRlIiwiY3JlYXRlZEF0IiwiY3JlYXRlVGFzayIsImlucHV0Iiwibm93IiwidG9JU09TdHJpbmciLCJpZCIsImdsb2JhbFRoaXMiLCJjcnlwdG8iLCJyYW5kb21VVUlEIiwiTWF0aCIsInJhbmRvbSIsInRvU3RyaW5nIiwidGFzayIsInRpdGxlIiwiZGVzY3JpcHRpb24iLCJkb25lIiwidW5zaGlmdCIsInVwZGF0ZVRhc2siLCJwYXRjaCIsImlkeCIsImZpbmRJbmRleCIsInQiLCJkZWxldGVUYXNrIiwic3BsaWNlIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/data.js\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Ftasks%2Froute&page=%2Fapi%2Ftasks%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Ftasks%2Froute.js&appDir=C%3A%5CUsers%5Csahil%5CDownloads%5Ctask-tracker%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Csahil%5CDownloads%5Ctask-tracker&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Ftasks%2Froute&page=%2Fapi%2Ftasks%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Ftasks%2Froute.js&appDir=C%3A%5CUsers%5Csahil%5CDownloads%5Ctask-tracker%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Csahil%5CDownloads%5Ctask-tracker&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_sahil_Downloads_task_tracker_app_api_tasks_route_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/tasks/route.js */ \"(rsc)/./app/api/tasks/route.js\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/tasks/route\",\n        pathname: \"/api/tasks\",\n        filename: \"route\",\n        bundlePath: \"app/api/tasks/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\sahil\\\\Downloads\\\\task-tracker\\\\app\\\\api\\\\tasks\\\\route.js\",\n    nextConfigOutput,\n    userland: C_Users_sahil_Downloads_task_tracker_app_api_tasks_route_js__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZ0YXNrcyUyRnJvdXRlJnBhZ2U9JTJGYXBpJTJGdGFza3MlMkZyb3V0ZSZhcHBQYXRocz0mcGFnZVBhdGg9cHJpdmF0ZS1uZXh0LWFwcC1kaXIlMkZhcGklMkZ0YXNrcyUyRnJvdXRlLmpzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNzYWhpbCU1Q0Rvd25sb2FkcyU1Q3Rhc2stdHJhY2tlciU1Q2FwcCZwYWdlRXh0ZW5zaW9ucz10c3gmcGFnZUV4dGVuc2lvbnM9dHMmcGFnZUV4dGVuc2lvbnM9anN4JnBhZ2VFeHRlbnNpb25zPWpzJnJvb3REaXI9QyUzQSU1Q1VzZXJzJTVDc2FoaWwlNUNEb3dubG9hZHMlNUN0YXNrLXRyYWNrZXImaXNEZXY9dHJ1ZSZ0c2NvbmZpZ1BhdGg9dHNjb25maWcuanNvbiZiYXNlUGF0aD0mYXNzZXRQcmVmaXg9Jm5leHRDb25maWdPdXRwdXQ9JnByZWZlcnJlZFJlZ2lvbj0mbWlkZGxld2FyZUNvbmZpZz1lMzAlM0QhIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7O0FBQStGO0FBQ3ZDO0FBQ3FCO0FBQ29CO0FBQ2pHO0FBQ0E7QUFDQTtBQUNBLHdCQUF3Qix5R0FBbUI7QUFDM0M7QUFDQSxjQUFjLGtFQUFTO0FBQ3ZCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQSxZQUFZO0FBQ1osQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBLFFBQVEsc0RBQXNEO0FBQzlEO0FBQ0EsV0FBVyw0RUFBVztBQUN0QjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQzBGOztBQUUxRiIsInNvdXJjZXMiOlsiIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3JvdXRlLWtpbmRcIjtcbmltcG9ydCB7IHBhdGNoRmV0Y2ggYXMgX3BhdGNoRmV0Y2ggfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvcGF0Y2gtZmV0Y2hcIjtcbmltcG9ydCAqIGFzIHVzZXJsYW5kIGZyb20gXCJDOlxcXFxVc2Vyc1xcXFxzYWhpbFxcXFxEb3dubG9hZHNcXFxcdGFzay10cmFja2VyXFxcXGFwcFxcXFxhcGlcXFxcdGFza3NcXFxccm91dGUuanNcIjtcbi8vIFdlIGluamVjdCB0aGUgbmV4dENvbmZpZ091dHB1dCBoZXJlIHNvIHRoYXQgd2UgY2FuIHVzZSB0aGVtIGluIHRoZSByb3V0ZVxuLy8gbW9kdWxlLlxuY29uc3QgbmV4dENvbmZpZ091dHB1dCA9IFwiXCJcbmNvbnN0IHJvdXRlTW9kdWxlID0gbmV3IEFwcFJvdXRlUm91dGVNb2R1bGUoe1xuICAgIGRlZmluaXRpb246IHtcbiAgICAgICAga2luZDogUm91dGVLaW5kLkFQUF9ST1VURSxcbiAgICAgICAgcGFnZTogXCIvYXBpL3Rhc2tzL3JvdXRlXCIsXG4gICAgICAgIHBhdGhuYW1lOiBcIi9hcGkvdGFza3NcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL3Rhc2tzL3JvdXRlXCJcbiAgICB9LFxuICAgIHJlc29sdmVkUGFnZVBhdGg6IFwiQzpcXFxcVXNlcnNcXFxcc2FoaWxcXFxcRG93bmxvYWRzXFxcXHRhc2stdHJhY2tlclxcXFxhcHBcXFxcYXBpXFxcXHRhc2tzXFxcXHJvdXRlLmpzXCIsXG4gICAgbmV4dENvbmZpZ091dHB1dCxcbiAgICB1c2VybGFuZFxufSk7XG4vLyBQdWxsIG91dCB0aGUgZXhwb3J0cyB0aGF0IHdlIG5lZWQgdG8gZXhwb3NlIGZyb20gdGhlIG1vZHVsZS4gVGhpcyBzaG91bGRcbi8vIGJlIGVsaW1pbmF0ZWQgd2hlbiB3ZSd2ZSBtb3ZlZCB0aGUgb3RoZXIgcm91dGVzIHRvIHRoZSBuZXcgZm9ybWF0LiBUaGVzZVxuLy8gYXJlIHVzZWQgdG8gaG9vayBpbnRvIHRoZSByb3V0ZS5cbmNvbnN0IHsgd29ya0FzeW5jU3RvcmFnZSwgd29ya1VuaXRBc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzIH0gPSByb3V0ZU1vZHVsZTtcbmZ1bmN0aW9uIHBhdGNoRmV0Y2goKSB7XG4gICAgcmV0dXJuIF9wYXRjaEZldGNoKHtcbiAgICAgICAgd29ya0FzeW5jU3RvcmFnZSxcbiAgICAgICAgd29ya1VuaXRBc3luY1N0b3JhZ2VcbiAgICB9KTtcbn1cbmV4cG9ydCB7IHJvdXRlTW9kdWxlLCB3b3JrQXN5bmNTdG9yYWdlLCB3b3JrVW5pdEFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MsIHBhdGNoRmV0Y2gsICB9O1xuXG4vLyMgc291cmNlTWFwcGluZ1VSTD1hcHAtcm91dGUuanMubWFwIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Ftasks%2Froute&page=%2Fapi%2Ftasks%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Ftasks%2Froute.js&appDir=C%3A%5CUsers%5Csahil%5CDownloads%5Ctask-tracker%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Csahil%5CDownloads%5Ctask-tracker&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(ssr)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "../app-render/work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Ftasks%2Froute&page=%2Fapi%2Ftasks%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Ftasks%2Froute.js&appDir=C%3A%5CUsers%5Csahil%5CDownloads%5Ctask-tracker%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Csahil%5CDownloads%5Ctask-tracker&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();