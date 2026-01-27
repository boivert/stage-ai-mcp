import { google } from 'googleapis';

export class GoogleDriveClient {
  private drive: any;
  
  constructor(serviceAccountKey: string) {
    const credentials = JSON.parse(serviceAccountKey);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/drive.readonly']
    });
    
    this.drive = google.drive({ version: 'v3', auth });
  }
  
  async listFiles(folderId: string) {
    const allFiles: any[] = [];
    await this.listAllFiles(folderId, allFiles);
    return allFiles;
  }
  
  async listAllFiles(folderId: string, allFiles: any[]) {
    const response = await this.drive.files.list({
      q: `'${folderId}' in parents`,
      fields: 'files(id, name, mimeType, parents)'
    });
    
    for (const file of response.data.files) {
      if (file.mimeType === 'application/vnd.google-apps.folder') {
        await this.listAllFiles(file.id, allFiles);
      } else {
        allFiles.push(file);
      }
    }
  }
  
  async getFileContent(fileId: string, mimeType: string) {
    if (mimeType === 'application/vnd.google-apps.document') {
      const response = await this.drive.files.export({
        fileId,
        mimeType: 'text/plain'
      });
      return response.data;
    } else if (mimeType === 'application/vnd.google-apps.spreadsheet') {
      const response = await this.drive.files.export({
        fileId,
        mimeType: 'text/csv'
      });
      return response.data;
    }
    return null;
  }
}