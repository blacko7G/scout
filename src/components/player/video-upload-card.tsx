import React from "react";
import { motion } from "framer-motion";
import { Card, CardBody, CardFooter, Button, Input } from "@heroui/react";
import { Icon } from "@iconify/react";

interface VideoUploadCardProps {
  onUpload: (file: File, title: string, description: string) => void;
}

const VideoUploadCard: React.FC<VideoUploadCardProps> = ({ onUpload }) => {
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [file, setFile] = React.useState<File | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };
  
  const handleUpload = () => {
    if (file && title) {
      onUpload(file, title, description);
      setTitle("");
      setDescription("");
      setFile(null);
    }
  };
  
  return (
    <Card className="border border-divider">
      <CardBody>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">Upload Highlight Video</h3>
            <Icon icon="lucide:video" className="text-primary text-xl" />
          </div>
          
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer ${isDragging ? 'border-primary bg-primary/5' : 'border-divider'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="video/*"
              className="hidden"
            />
            
            {file ? (
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Icon icon="lucide:check" className="text-primary text-xl" />
                </div>
                <p className="font-medium">{file.name}</p>
                <p className="text-default-500 text-sm">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-default-100 flex items-center justify-center">
                  <Icon icon="lucide:upload-cloud" className="text-default-500 text-xl" />
                </div>
                <p className="font-medium">Drag & drop video file here</p>
                <p className="text-default-500 text-sm">or click to browse</p>
                <p className="text-xs text-default-400 mt-2">Max file size: 100MB</p>
              </div>
            )}
          </motion.div>
          
          <div className="flex flex-col gap-3">
            <Input
              label="Video Title"
              placeholder="Enter a title for your video"
              value={title}
              onValueChange={setTitle}
            />
            
            <Input
              label="Description (optional)"
              placeholder="Add a short description"
              value={description}
              onValueChange={setDescription}
            />
          </div>
        </div>
      </CardBody>
      
      <CardFooter className="border-t border-divider pt-3">
        <Button 
          color="primary" 
          className="w-full"
          startContent={<Icon icon="lucide:upload" />}
          isDisabled={!file || !title}
          onPress={handleUpload}
        >
          Upload Video
        </Button>
      </CardFooter>
    </Card>
  );
};

export default VideoUploadCard;