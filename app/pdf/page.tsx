// app/pdf/PdfChatWidget.tsx
"use client";

import React, { useState } from "react";
import { Upload, Send, FileText, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function PdfChatWidget() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [uploadMessage, setUploadMessage] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sources, setSources] = useState<{ id: string; score: number }[]>([]);
  const [loadingChat, setLoadingChat] = useState(false);

  // Upload Handler
  const handleUpload = async () => {
    if (!file) return;

    setUploadStatus("uploading");
    setUploadMessage("");
    setAnswer("");
    setSources([]);

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("/api/pdf/upload", {
        method: "POST",
        body: fd,
      });

      const json = await res.json();

      if (!res.ok) {
        setUploadStatus("error");
        setUploadMessage(json.error || "Upload failed");
      } else {
        setUploadStatus("success");
        setUploadMessage(`Indexed ${json.indexed || "?"} chunks successfully`);
      }
    } catch (err: any) {
      setUploadStatus("error");
      setUploadMessage("Upload failed: " + err.message);
    }
  };

  // Ask Question Handler
  const handleAsk = async () => {
    if (!question.trim()) return;

    setLoadingChat(true);
    setAnswer("");
    setSources([]);

    try {
      const res = await fetch("/api/pdf/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const json = await res.json();

      if (!res.ok) {
        setAnswer(`Error: ${json.error || "Something went wrong"}`);
      } else {
        setAnswer(json.answer || "No answer returned.");
        setSources(json.sources || []);
      }
    } catch (err: any) {
      setAnswer("Error: " + err.message);
    } finally {
      setLoadingChat(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto px-4 py-8">
        <Card className="border shadow-lg">
          <CardHeader className="text-center pb-8">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-primary/10 rounded-full">
                <FileText className="h-12 w-12 text-primary" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold">PDF AI Chat</CardTitle>
            <CardDescription className="text-base mt-2">
              Upload a PDF and ask any question — get precise answers with source references
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* Upload Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload PDF Document
              </h3>

              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="flex-1"
                />
                <Button
                  onClick={handleUpload}
                  disabled={!file || uploadStatus === "uploading"}
                  size="lg"
                  className="min-w-fit"
                >
                  {uploadStatus === "uploading" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Indexing...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload & Index
                    </>
                  )}
                </Button>
              </div>

              {/* Upload Feedback */}
              {uploadStatus === "success" && (
                <Alert className="border-green-200 bg-green-50 dark:bg-green-950/20">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800 dark:text-green-300">
                    {uploadMessage}
                  </AlertDescription>
                </Alert>
              )}
              {uploadStatus === "error" && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{uploadMessage}</AlertDescription>
                </Alert>
              )}
            </div>

            <div className="h-px bg-border" />

            {/* Chat Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Send className="h-5 w-5" />
                Ask a Question
              </h3>

              <div className="flex flex-col gap-4">
                <Textarea
                  placeholder="What would you like to know from the document?"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="min-h-32 resize-none"
                  disabled={uploadStatus !== "success"}
                />
                <div className="flex justify-end">
                  <Button
                    onClick={handleAsk}
                    disabled={!question.trim() || loadingChat || uploadStatus !== "success"}
                    size="lg"
                  >
                    {loadingChat ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Thinking...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Ask AI
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Answer Display */}
              {answer && (
                <Card className="bg-muted/50 border">
                  <CardHeader>
                    <CardTitle className="text-lg">Answer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="max-h-96 pr-4">
                      <pre className="whitespace-pre-wrap font-sans text-foreground leading-relaxed">
                        {answer}
                      </pre>
                    </ScrollArea>

                    {sources.length > 0 && (
                      <div className="mt-6 pt-6 border-t">
                        <p className="text-sm font-medium text-muted-foreground mb-3">
                          Sources (retrieved chunks)
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {sources.map((s) => (
                            <Badge key={s.id} variant="secondary" className="font-mono">
                              {s.id.split("_").pop()} — {s.score.toFixed(3)}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}