class Tabel {
    constructor(nameTable, columns) {
        this.nameTable = nameTable;
        this.columns = columns;
        this.records = new Map();
    }

    insert(id, newRecord) {
        for (let column in newRecord) {
            if (!(column in this.columns)) {
                throw new Error(`Column ${column} does not exist in the table ${this.nameTable}`);
            }
            if (typeof newRecord[column] !== this.columns[column]) {
            throw new Error(`Value for column ${column} must be of type ${this.columns[column]}`);
            }
        }
        this.records.set(id, newRecord);
        console.log(`Pomyślnie dodano rekord o ID: ${id}`);
    }

    select(id) {
        if (this.records.has(id)) {
            return this.records.get(id);
        } else {
            return `Brak rekordu o ID: ${id}`;
        }
    }

    delete(id) {
        if (this.records.has(id)) {
            this.records.delete(id);
            return `Pomyślnie usunięto rekord o ID: ${id}`;
        } else {
            return `Brak rekordu o ID: ${id}`;
        }
    }
}


