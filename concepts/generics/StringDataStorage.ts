class DataStorageS {

  private data: string[]=[]

  addItem(item: string ) {
    this.data.push(item);
  }

  getItems(): string[] {
    return [...this.data];
  }


}

const sStorage = new DataStorageS();
sStorage.addItem("Anantha");
sStorage.addItem("123");
//stringStorage.addItem(345);


