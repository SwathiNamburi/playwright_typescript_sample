
class DataStorageN {

    private data: number[]=[]
  
    addItem(item: number ) {
      this.data.push(item);
    }
   
  
    getItems(): number[] {
      return [...this.data];
    }
  
  
  }
  
  const numberStorage = new DataStorageN();
  numberStorage.addItem(123);
  numberStorage.addItem(456);
  
console.log(numberStorage.getItems())


