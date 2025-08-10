my_cli_tool can be used to set up a new or existing Package.json.

After installing the package using "sudo npm install", it gives you access to use "my_cli_tool" as a command directly.

After you run this command, you will be given the chance to input the information you need in your Package.json file as below. 

Package Name (my_cli_tool): 
Version (1.0.0): 
Description (): 
Entry point (index.js): 
Test command (jest): 
Git repository (): 
Keywords (): 
Author (salahmel): 
Liscence (ISC): 


Default values have aleady been assigned as seen in the brackets in case you wish to create a default Package.json file. You just need to click enter on any of the information to access the default command.

After inputing the lisdcence, you will be given the opportunity to confirm this information. 

Once confirmed, the Package.json file is created (example for default seen below)
{
  "name": "my_cli_tool",
  "version": "1.0.0",
  "description": "",
  "entry point": "index.js",
  "scripts": {
    "test": "jest"
  },
  "repository": "",
  "keywords": [],
  "author": "salahmel"
}

Otherwise, if any value other than a yes or enter, this process is automatically aborted.