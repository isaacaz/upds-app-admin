import {
  ref,
  getDownloadURL,
  uploadBytes,
  deleteObject,
} from "firebase/storage";
import { FirebaseStorage } from "../firebase";
import { TUploadFile } from "../types/storage/storage";

type Storage = "images" | "documents"

/**
 * Upload a file to Firestore and returns the  selected file's url.
 * @param {string} file - File object.
 * @param {number} extraName - Array of extra names to be concatenated at the beginning of the file name.
 * @param {number} storage - Storage path -> images | payments. default images
 * @returns {string} - URL of the uploaded file.
 */


const onUploadFile = async (file: File, extraName: string[], storage: Storage = "images"): Promise<TUploadFile> => {
  try {
    const storageRef = ref(FirebaseStorage, `${storage}/`);
    const fullFileName = `${extraName.join("-")}__${new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })}__${file.name.replaceAll(' ', '-')}`.replaceAll("/", '-');

    const storageReference = ref(storageRef, fullFileName);

    await uploadBytes(storageReference, file, { contentType: file.type });

    const url = await getDownloadURL(storageReference);

    return {
      filename: file.name,
      url,
      ref: `${storage}/${fullFileName}`
    };
  } catch (error: any) {
    throw new Error(error.code)
  }
};

const onDeleteFile = async (refFile: string) => {
  try {
    const storageRef = ref(FirebaseStorage, refFile);
    await deleteObject(storageRef);
    return true

  } catch (e: any) {
    console.error('Error al eliminar el archivo:', e);
    throw new Error("Error al eliminar" + e.code);
  }
};

export default {
  onUploadFile,
  onDeleteFile
}