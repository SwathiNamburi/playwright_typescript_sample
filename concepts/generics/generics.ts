/*
Generics let you create reusable, flexible, and type-safe components, like functions, classes, 
and interfaces, without losing type information.

Why Use Generics?
Avoid `any` while still keeping flexibility
Create components that work with multiple types
Type inference and auto-complete support

*/


// basic generic function
function identify(value) {
  return value;
}

let output = identify('123')
console.log(output)

class DataStoragGeneric<T> {

  //private data: string[]=[]
  private data: T[] = [];
  //item: string | number
  addItem(item: T) {
    this.data.push(item);
  }

  getItems(): T[] {
    return [...this.data];
  }

}

const genericStorageS = new DataStoragGeneric<string>();
genericStorageS.addItem("Anantha");

const genericStorageN = new DataStoragGeneric<number>();
genericStorageN.addItem(123);

// mixedStorage.addItem(123);
console.log(genericStorageS.getItems())
genericStorageN.addItem(123);

