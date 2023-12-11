export const downloadFile = async (url: string, fileName: string) => {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.status}`);
        }

        const blob = await response.blob();
        const fileUrl = window.URL.createObjectURL(new Blob([blob]));

        const link = document.createElement('a');
        link.href = fileUrl;
        link.setAttribute('download', `${new Date().getTime()}__${fileName}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error: any) {
        console.error(error.message);
    }
};

