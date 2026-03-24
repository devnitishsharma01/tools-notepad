export default function saveAsTxt(content: string) {
    const link = document.createElement("a");
    const file = new Blob([content], { type: 'text/plain' });
    link.href = URL.createObjectURL(file);
    link.download = "download.txt";
    link.click();
    URL.revokeObjectURL(link.href);
}