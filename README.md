## Display a Hierarchical tree structure in Angular

## Input Data 

You are given the following 'tree' object"

const tree = {
    "a":["b","c"],
    "b":["d","e"],
    "c":["f","g"],
    "e":["h","i"],
    "f":["j","k"]
}

## Output Data 
-a
  -b 
    -d
    -e
      -h 
      -i
  -c
    -f
      -j
      -k
    -g

## Getting Started
The app can be installed by cloning the git repository

```bash
git clone https://github.com/patilvaibhav45/tree-structure.git folder-name
```

Then cd into directory and run npm install

```bash
cd folder-name
npm install
```

After the entire installation you need to run the project in own directory

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.