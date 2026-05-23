class Tabel {

    #records = new Map();

    constructor(nameTable, columns) {
        this.nameTable = nameTable;
        this.columns = columns;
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
        this.#records.set(id, newRecord);
        console.log(`Pomyślnie dodano rekord o ID: ${id}`);
    }

    select(id) {
        return this.#records.has(id)
            ? this.#records.get(id)
            : `Brak rekordu o ID: ${id}`;
    }

    delete(id) {
        if (this.#records.has(id)) {
            this.#records.delete(id);
            return `Pomyślnie usunięto rekord o ID: ${id}`;
        } else {
            return `Brak rekordu o ID: ${id}`;
        }
    }
}

class DataBase {
    constructor() {
        this.tabele = {};
    }
    
    createTable(nameTable, columns) {
        let nowaTabela = new Tabel(nameTable, columns);
        this.tabele[nameTable] = nowaTabela;
    }

    getTable(nameTable) {
        return this.tabele[nameTable];
    }
}