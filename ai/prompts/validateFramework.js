// const fs = require('fs');
// const path = require('path');

// /**
//  * Validate Framework Structure and Conventions
//  * Checks that generated tests follow the framework patterns
//  */

// const FRAMEWORK_RULES = {
//   VALID_DIRS: {
//     pages: true,
//     Helpers: true,
//     'test-data': true,
//     tests: true,
//     'generated-tests': true,
//   },
  
//   READ_ONLY_DIRS: ['pages', 'Helpers', 'test-data', 'tests', 'playwright.config.js'],
  
//   REQUIRED_PATTERNS: {
//     asyncAwait: /async\s+\(/,
//     pageLocator: /page\.locator\(|page\.getByRole\(|page\.getByPlaceholder\(/,
//     expectAssertions: /expect\(/,
//     playwright: /@playwright\/test/,
//   },
  
//   FORBIDDEN_PATTERNS: {
//     hardcodedWaits: /waitForTimeout\s*\(\d+\)|setTimeout|sleep/,
//     rawSelectors: /page\.querySelector|document\.|window\.|eval|Function/,
//     keyboardEvents: /page\.keyboard|keyboard\.type|keyboard\.press/,
//   },
// };

// class FrameworkValidator {
//   constructor(projectRoot = '.') {
//     this.projectRoot = projectRoot;
//     this.errors = [];
//     this.warnings = [];
//     this.passes = [];
//   }

//   /**
//    * Validate generated test file
//    */
//   validateTestFile(filePath) {
//     if (!fs.existsSync(filePath)) {
//       this.errors.push(`❌ Test file not found: ${filePath}`);
//       return false;
//     }

//     const content = fs.readFileSync(filePath, 'utf-8');
//     const fileName = path.basename(filePath);

//     // Check file is in generated-tests directory
//     if (!filePath.includes('generated-tests')) {
//       this.warnings.push(`⚠️  Test should be in generated-tests/ directory: ${fileName}`);
//     }

//     // Check required patterns
//     this.validateRequiredPatterns(content, filePath);

//     // Check forbidden patterns
//     this.validateForbiddenPatterns(content, filePath);

//     // Check imports
//     this.validateImports(content, filePath);

//     return this.errors.length === 0;
//   }

//   /**
//    * Validate test file contains required patterns
//    */
//   validateRequiredPatterns(content, filePath) {
//     const fileName = path.basename(filePath);

//     if (!FRAMEWORK_RULES.REQUIRED_PATTERNS.asyncAwait.test(content)) {
//       this.warnings.push(`⚠️  ${fileName}: Missing async/await pattern`);
//     }

//     if (!FRAMEWORK_RULES.REQUIRED_PATTERNS.expectAssertions.test(content)) {
//       this.warnings.push(`⚠️  ${fileName}: Missing expect assertions`);
//     }

//     if (!FRAMEWORK_RULES.REQUIRED_PATTERNS.playwright.test(content)) {
//       this.warnings.push(`⚠️  ${fileName}: Not using @playwright/test`);
//     }

//     if (!FRAMEWORK_RULES.REQUIRED_PATTERNS.pageLocator.test(content)) {
//       this.warnings.push(`⚠️  ${fileName}: Not using page.locator() for element selection`);
//     }

//     if (FRAMEWORK_RULES.REQUIRED_PATTERNS.asyncAwait.test(content)) {
//       this.passes.push(`✅ ${fileName}: Uses async/await`);
//     }

//     if (FRAMEWORK_RULES.REQUIRED_PATTERNS.expectAssertions.test(content)) {
//       this.passes.push(`✅ ${fileName}: Uses expect assertions`);
//     }
//   }

//   /**
//    * Validate test file doesn't contain forbidden patterns
//    */
//   validateForbiddenPatterns(content, filePath) {
//     const fileName = path.basename(filePath);

//     if (FRAMEWORK_RULES.FORBIDDEN_PATTERNS.hardcodedWaits.test(content)) {
//       this.errors.push(`❌ ${fileName}: Contains hardcoded waits (waitForTimeout, setTimeout, sleep)`);
//     }

//     if (FRAMEWORK_RULES.FORBIDDEN_PATTERNS.rawSelectors.test(content)) {
//       this.errors.push(`❌ ${fileName}: Contains raw selectors (querySelector, document., window., eval)`);
//     }

//     if (FRAMEWORK_RULES.FORBIDDEN_PATTERNS.keyboardEvents.test(content)) {
//       this.warnings.push(`⚠️  ${fileName}: Uses keyboard events (should use locators instead)`);
//     }
//   }

//   /**
//    * Validate test imports
//    */
//   validateImports(content, filePath) {
//     const fileName = path.basename(filePath);

//     // Check for proper imports
//     const hasPageImports = /require\(['"]\.\.\/pages\//.test(content);
//     const hasHelperImports = /require\(['"]\.\.\/Helpers\//.test(content);
//     const hasTestDataImports = /require\(['"]\.\.\/test-data\//.test(content);

//     if (hasPageImports) {
//       this.passes.push(`✅ ${fileName}: Imports page objects correctly`);
//     }

//     if (hasTestDataImports) {
//       this.passes.push(`✅ ${fileName}: Imports test data correctly`);
//     }

//     // Check if trying to modify framework files
//     if (/\.\.\/pages\/.*\.js['"]/.test(content) && 
//         /= new |\.prototype\.|Object\.assign/.test(content)) {
//       this.errors.push(`❌ ${fileName}: Attempting to modify page objects`);
//     }
//   }

//   /**
//    * Validate project structure
//    */
//   validateProjectStructure() {
//     const requiredDirs = ['pages', 'Helpers', 'test-data', 'tests', 'generated-tests'];

//     requiredDirs.forEach(dir => {
//       const dirPath = path.join(this.projectRoot, dir);
//       if (fs.existsSync(dirPath)) {
//         this.passes.push(`✅ Directory exists: ${dir}/`);
//       } else {
//         this.errors.push(`❌ Missing required directory: ${dir}/`);
//       }
//     });

//     // Check for required files
//     const requiredFiles = ['package.json', 'playwright.config.js'];
//     requiredFiles.forEach(file => {
//       const filePath = path.join(this.projectRoot, file);
//       if (fs.existsSync(filePath)) {
//         this.passes.push(`✅ File exists: ${file}`);
//       } else {
//         this.errors.push(`❌ Missing required file: ${file}`);
//       }
//     });
//   }

//   /**
//    * Validate Page Object Models
//    */
//   validatePageObjects() {
//     const pagesDir = path.join(this.projectRoot, 'pages');
//     if (!fs.existsSync(pagesDir)) return;

//     const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.js'));
//     files.forEach(file => {
//       const filePath = path.join(pagesDir, file);
//       const content = fs.readFileSync(filePath, 'utf-8');

//       if (/class\s+\w+/.test(content)) {
//         this.passes.push(`✅ Page Object: ${file} uses class pattern`);
//       }

//       if (/constructor\(page\)/.test(content)) {
//         this.passes.push(`✅ Page Object: ${file} accepts page in constructor`);
//       }

//       if (/this\.page = page/.test(content)) {
//         this.passes.push(`✅ Page Object: ${file} stores page reference`);
//       }
//     });
//   }

//   /**
//    * Print validation report
//    */
//   printReport() {
//     console.log('\n' + '='.repeat(60));
//     console.log('FRAMEWORK VALIDATION REPORT');
//     console.log('='.repeat(60) + '\n');

//     if (this.errors.length > 0) {
//       console.log('ERRORS:');
//       this.errors.forEach(err => console.log(err));
//       console.log();
//     }

//     if (this.warnings.length > 0) {
//       console.log('WARNINGS:');
//       this.warnings.forEach(warn => console.log(warn));
//       console.log();
//     }

//     if (this.passes.length > 0) {
//       console.log('PASSED CHECKS:');
//       this.passes.forEach(pass => console.log(pass));
//       console.log();
//     }

//     console.log('='.repeat(60));
//     console.log(`SUMMARY: ${this.errors.length} errors, ${this.warnings.length} warnings, ${this.passes.length} passed`);
//     console.log('='.repeat(60) + '\n');

//     return this.errors.length === 0;
//   }

//   /**
//    * Run full validation
//    */
//   validate(testFilePath = null) {
//     this.validateProjectStructure();
//     this.validatePageObjects();

//     if (testFilePath) {
//       this.validateTestFile(testFilePath);
//     }

//     return this.printReport();
//   }
// }

// // Run validation if called directly
// if (require.main === module) {
//   const testFile = process.argv[2] || './generated-tests/loan-slider.spec.js';
//   const validator = new FrameworkValidator('.');
//   const isValid = validator.validate(testFile);
//   process.exit(isValid ? 0 : 1);
// }

// module.exports = { FrameworkValidator };
