/**
 * Documentation-only type declarations for visual-audit config authoring.
 * This file is valid JavaScript so it can live beside the executable script.
 */

/**
 * @typedef {Object} VisualRegion
 * @property {string} name
 * @property {string} referenceSelector
 * @property {string} localSelector
 */

/**
 * @typedef {Object} VisualAuditCase
 * @property {string} name
 * @property {string=} referenceUrl
 * @property {string=} localUrl
 * @property {string=} referenceContent
 * @property {string=} localContent
 * @property {{width:number,height:number}} viewport
 * @property {{width:number,height:number}=} screen
 * @property {Object=} screenshot
 * @property {Object=} ready
 * @property {Object=} hide
 * @property {VisualRegion[]=} regions
 * @property {(page:any)=>Promise<void>=} prepareReference
 * @property {(page:any)=>Promise<void>=} prepareLocal
 */

/**
 * @typedef {Object} VisualAuditConfig
 * @property {string} outputDir
 * @property {Object=} launch
 * @property {Object=} defaults
 * @property {Object=} comparison
 * @property {string=} stabilityCss
 * @property {VisualAuditCase[]} cases
 */

export {};
