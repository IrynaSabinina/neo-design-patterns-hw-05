import fs from "fs";
import path from "path";
import { DirectoryReport } from "./DirectoryReport";

export class DirectoryAnalyzer {
  analyze(dirPath: string): DirectoryReport {
    let report: DirectoryReport = {
      totalFiles: 0,
      totalDirs: 0,
      totalSize: 0,
      extensions: {},
    };

    const traverse = (currentPath: string) => {
      const items = fs.readdirSync(currentPath);

      for (const item of items) {
        const fullPath = path.join(currentPath, item);
        const stats = fs.statSync(fullPath);

        if (stats.isDirectory()) {
          report.totalDirs++;
          traverse(fullPath);
        } else {
          report.totalFiles++;
          report.totalSize += stats.size;

          const ext = path.extname(item) || "no_ext";
          report.extensions[ext] = (report.extensions[ext] || 0) + 1;
        }
      }
    };

    traverse(dirPath);
    return report;
  }
}
