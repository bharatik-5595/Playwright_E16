import { test } from "@playwright/test";
import ExcelJS from "exceljs";
import path from 'path'

test("print multiple data from excel", async () => {
  const book = new ExcelJS.Workbook();

  await book.xlsx.readFile(
    path.join(__dirname, "../Bharati/Demo.xlsx")
  );

  const sheet = book.getWorksheet("MultipleData");

  for (let row = 2; row <= sheet!.actualRowCount; row++) {
    console.log(`Row ${row}`);

    for (let column = 1; column <= sheet!.actualColumnCount; column++) {
      const data = sheet!.getRow(row).getCell(column).toString();
      console.log(data);
    }
  }
});