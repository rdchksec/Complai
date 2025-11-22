import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, X, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Document {
  type: string;
  name?: string;
}

const REQUIRED_DOCUMENTS = [
  { type: "proof_of_funds", label: "Proof of Funds" },
  { type: "proof_of_address", label: "Proof of Address" },
  { type: "kyc", label: "KYC Document" },
  { type: "tax_id", label: "Tax ID / SSN" },
];

const DocumentUpload = () => {
  const [documents, setDocuments] = useState<Document[]>(
    REQUIRED_DOCUMENTS.map((doc) => ({ type: doc.type }))
  );
  const { toast } = useToast();

  const handleUpload = (type: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please upload a file smaller than 5MB",
        variant: "destructive",
      });
      return;
    }

    // Validate file type
    const validTypes = ["application/pdf", "image/jpeg", "image/png"];
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid File Type",
        description: "Please upload a PDF, JPG, or PNG file",
        variant: "destructive",
      });
      return;
    }

    setDocuments((prev) =>
      prev.map((doc) =>
        doc.type === type ? { ...doc, name: file.name } : doc
      )
    );

    toast({
      title: "Document Uploaded",
      description: `${file.name} uploaded successfully`,
    });
  };

  const handleDelete = (type: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.type === type ? { type: doc.type } : doc
      )
    );

    toast({
      title: "Document Deleted",
      description: "Document removed successfully",
    });
  };

  return (
    <div className="space-y-3">
      {documents.map((doc) => {
        const docInfo = REQUIRED_DOCUMENTS.find((d) => d.type === doc.type);
        return (
          <div
            key={doc.type}
            className="flex items-center justify-between p-3 bg-muted rounded-lg"
          >
            <div className="flex items-center gap-3 flex-1">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{docInfo?.label}</p>
                {doc.name && (
                  <p className="text-xs text-muted-foreground truncate">
                    {doc.name}
                  </p>
                )}
              </div>
            </div>

            {doc.name ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(doc.type)}
              >
                <X className="h-4 w-4" />
              </Button>
            ) : (
              <label htmlFor={`upload-${doc.type}`}>
                <Button variant="outline" size="sm" asChild>
                  <span>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload
                  </span>
                </Button>
                <input
                  id={`upload-${doc.type}`}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(e) => handleUpload(doc.type, e)}
                />
              </label>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default DocumentUpload;
