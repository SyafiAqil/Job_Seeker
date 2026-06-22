import { Injectable } from '@nestjs/common';
import { ifError } from 'assert';
import { UploadApiErrorResponse, UploadApiResponse } from 'cloudinary';
import { error } from 'console';
import cloudinary from 'src/helper/cloudinary.config';


@Injectable()
export class CloudinaryService {
    async uploadfile (file: Express.Multer.File,folder:string): Promise<UploadApiErrorResponse | UploadApiResponse> {
        return await new Promise((resolve, reject) => {
            const upload = cloudinary.uploader.upload_stream(
                {
                    folder,
                    access_mode: `public`,
                    resource_type: `auto`
                },
                (error, result) => {
                    if (error) return reject(error)
                        resolve(result!)
                }
            )
            upload.end(file.buffer)
        })
    }
    async removeFile(URL: string){
        const sliceURL = URL.split(`/`)
        const filename = sliceURL.pop()
        const folder = sliceURL.pop()
        const fileID = `${folder}/${filename?.split(`.`)[0]}`

        return await cloudinary.uploader.destroy(fileID)
    }
}
