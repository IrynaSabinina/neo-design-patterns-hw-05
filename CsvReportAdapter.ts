import { ReportAdapter } from "./ReportAdapter";
import { DirectoryReport } from "./DirectoryReport";

export class CsvReportAdapter implements ReportAdapter {
  export(report: DirectoryReport): string {
    let csv = `totalFiles,totalDirs,totalSize\n`;
    csv += `${report.totalFiles},${report.totalDirs},${report.totalSize}\n\n`;
    csv += `extension,count\n`;

    for (const [ext, count] of Object.entries(report.extensions)) {
      csv += `${ext},${count}\n`;
    }

    return csv;
  }
}
