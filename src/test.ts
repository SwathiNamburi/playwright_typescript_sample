/*
Generics let you create reusable, flexible, and type-safe components, like functions, classes, 
and interfaces, without losing type information.

Why Use Generics?
Avoid `any` while still keeping flexibility
Create components that work with multiple types
Type inference and auto-complete support

*/


class DataStorageS {

  private data: string[]=[]

  addItem(item: string ) {
    this.data.push(item);
  }

  getItems(): string[] {
    return [...this.data];
  }


}


class DataStorageN {

  private data: number[]=[]

  addItem(item: number ) {
    this.data.push(item);
  }



  getItems(): number[] {
    return [...this.data];
  }


}


class DataStorageNS {

  //private data: string[]=[]
  private data:  (string | number)[] = [];
  //item: string | number
  addItem(item: string | number) {
    this.data.push(item);
  }

  getItems(): (string| number)[] {
    return [...this.data];
  }


}

const stringStorage = new DataStorageS();
stringStorage.addItem("Anantha");
stringStorage.addItem("123");
//stringStorage.addItem(345);
console.log(stringStorage.getItems())

const mixedStorage = new DataStorageNS();
mixedStorage.addItem("Anantha");
mixedStorage.addItem("123");

console.log(mixedStorage.getItems())




class DataStoragGeneric<T> {

  //private data: string[]=[]
  private data:  T[] = [];
  //item: string | number
  addItem(item: T) {
    this.data.push(item);
  }

  getItems(): T[] {
    return [...this.data];
  }


}





const genericStorageS = new DataStoragGeneric<string>();
mixedStorage.addItem("Anantha");


const genericStorageN = new DataStoragGeneric<number>();
mixedStorage.addItem(123);


// mixedStorage.addItem(123);

console.log(genericStorageS.getItems())




