
import XLSX from 'xlsx'

export function excelReader(fileName, sheetName) {

    const workbook = XLSX.readFile(fileName);

    const sheet = workbook.Sheets[sheetName];

    const data = XLSX.utils.sheet_to_json(sheet);

    return data;
}

// excelReader('C:\Users\Keerthi\Desktop\Book1.xlsx','Sheet3');