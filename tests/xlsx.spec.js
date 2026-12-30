import { excelReader } from '../utils/excelReader.js'
import { test } from '@playwright/test'

test('excel', async () => {
    const testData = excelReader(
        'C:\\Users\\Keerthi\\Desktop\\Book1.xlsx',
        'Sheet3'
    );
    console.log(testData)
})

