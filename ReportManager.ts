import { ReportAdapter } from "./ReportAdapter";
import { JsonReportAdapter } from "./JsonReportAdapter";
import { CsvReportAdapter } from "./CsvReportAdapter";
import { XmlReportAdapter } from "./XmlReportAdapter";
import { AnalyzerFacade } from "./AnalyzerFacade";
import * as fs from "fs";
import * as path from "path";

export class ReportManager {
  private format: string;

  constructor(format: string) {
    this.format = format.toLowerCase();
  }

  generateReport(targetPath: string) {
    try {
      let adapter: ReportAdapter;
      switch (this.format) {
        case "csv":
          adapter = new CsvReportAdapter();
          break;
        case "xml":
          adapter = new XmlReportAdapter();
          break;
        case "json":
        default:
          adapter = new JsonReportAdapter();
      }

      const facade = new AnalyzerFacade(adapter);
      const reportContent = facade.generateReport(targetPath);

      // reports/ в корені проєкту
      const reportsDir = path.join(process.cwd(), "reports");
      if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir);
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      const filePath = path.join(
        reportsDir,
        `report-${timestamp}.${this.format}`
      );
      fs.writeFileSync(filePath, reportContent, "utf-8");

      console.log(`Report generated successfully: ${filePath}`);
    } catch (err) {
      console.error("Error generating report:", err);
    }
  }
}
