export interface DirectoryReport {
  totalFiles: number;
  totalDirs: number;
  totalSize: number;
  extensions: Record<string, number>;
}
