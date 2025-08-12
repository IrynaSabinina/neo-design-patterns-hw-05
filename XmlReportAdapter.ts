import { ReportAdapter } from "./ReportAdapter";
import { DirectoryReport } from "./DirectoryReport";

export class XmlReportAdapter implements ReportAdapter {
  export(report: DirectoryReport): string {
    let xml = `<report>\n`;
    xml += `  <totalFiles>${report.totalFiles}</totalFiles>\n`;
    xml += `  <totalDirs>${report.totalDirs}</totalDirs>\n`;
    xml += `  <totalSize>${report.totalSize}</totalSize>\n`;
    xml += `  <extensions>\n`;

    for (const [ext, count] of Object.entries(report.extensions)) {
      xml += `    <extension name="${ext}" count="${count}"/>\n`;
    }

    xml += `  </extensions>\n`;
    xml += `</report>\n`;
    return xml;
  }
}
