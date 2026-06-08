# topics -covered 
1. setup type script project (install & setup)
2. tsc , typescript compiler
3. tsconfig.json 
4. basic-data types
5. objects-arrays
6. explicit types
7. Dynamic (any ) types 
8. Better work flow, configure tsconfi.js 
9. Functions 
10. Type aliases 
11. Function signatures
12. classes 
13. Interfaces 
14. Enums 
15. Generics 


# ts-project
mkdir ts-project
cd ts-project
npm init -y

# install type script compiler 
npm install typescript --save-dev 
# npx tsc --init
Created a new tsconfig.json     with:                                                                                                                 TS 
  target: es2016
  module: commonjs
  strict: true
  esModuleInterop: true
  skipLibCheck: true
  forceConsistentCasingInFileNames: true

# update configuration file tsconfig.ts
 rootDir, outDir in config file , and create src and dist in poject 
 
# /* Skip type checking all .d.ts files. , it will check only the files in src floder and ignores rest */
 
  add after this line "skipLibCheck": true,
                                   
  }, "include": ["src"] 

# tsc -w 
  to watch for source file update
# npx tsc -p tsconfig.json
  This reads your custom config and compiles src/**/*.ts into dist/**/*.js.


# locator strategies 
  # XPATH
  1. absolute xpath traverse each node in the path till it finds the element (starts with / )
  2. absolute xpath do not use attributes (//)
  3. Writing relative XPath for web elements
  4. xpath with attributes, and or 
  5. Locating elements with inner text using XPath text method
    //*[text()='Sauce Labs Backpack']
    //*[text()="LOGIN"]  you can't use because it does not have inner text
  6. XPath Functions: Contains and Start with
  
  # CSS =>  Common CSS Selectors in Playwright

  1. #id	               => Element with specific ID
  2. .class	             => Element with specific class
  3. tag	               => Element by tag name (e.g., button)
  4. tag.class           => Element with specific tag and class
  5. [attr=value]	       => Element with a specific attribute
  6. input[type="text"]	 => Input fields of specific type
  7. div > span	         => Direct child selector, (div > input:nth-of-type(1))
  8. ul li:nth-child(2)	 => Second li in a ul



In Playwright we can use same locator strategies used for selenium or with any other frame work.
use xpath, css, id , classname and data-test. 

in Playwright the getBy* methods  (like getByRole, getByText, getByLabel, etc.) offer many advantages over traditional selectors like CSS or XPath. These methods are designed to promote better, more resilient, and accessible test automation.

WAI-ARIA Roles (getByRole)
# https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles
