import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Info, Building, File as FileIcon, X } from "lucide-react";
import type {
  ChecklistCategory,
  ChecklistFormData,
  TestCase,
} from "./types";

interface ChecklistFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isDarkMode: boolean;
  isViewMode: boolean;
  editingId: string | null;
  editingCategory: ChecklistCategory | null;
  formData: ChecklistFormData;
  onFormDataChange: React.Dispatch<React.SetStateAction<ChecklistFormData>>;
  pocPreview: string | null;
  onPocPreviewChange: (preview: string | null) => void;
  viewingTestCase: TestCase | null;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export function ChecklistFormDialog({
  open,
  onOpenChange,
  isDarkMode,
  isViewMode,
  editingId,
  editingCategory,
  formData,
  onFormDataChange,
  pocPreview,
  onPocPreviewChange,
  viewingTestCase,
  onSubmit,
}: ChecklistFormDialogProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    onFormDataChange((prev) => ({ ...prev, pocs: file }));

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onPocPreviewChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      onPocPreviewChange(file.name);
    }
  };

  const handleFileRemove = () => {
    onPocPreviewChange(null);
    onFormDataChange((prev) => ({ ...prev, pocs: null }));
    const fileInput = document.getElementById("pocs") as HTMLInputElement | null;
    if (fileInput) {
      fileInput.value = "";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`sm:max-w-[800px] flex flex-col max-h-[90vh] ${
          isDarkMode
            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
            : "bg-[#f5f5f5]"
        }`}
      >
        {isViewMode && viewingTestCase ? (
          <>
            <DialogHeader className="shrink-0 pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <DialogTitle
                    className={`text-2xl font-bold mb-1 ${
                      isDarkMode ? "text-[#f5f5f5]" : ""
                    }`}
                  >
                    Checklist Details
                  </DialogTitle>
                  <DialogDescription
                    className={isDarkMode ? "text-[#a3a3a3]" : ""}
                  >
                    Complete information about the checklist item
                  </DialogDescription>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onOpenChange(false)}
                  className={
                    isDarkMode ? "text-[#a3a3a3] hover:bg-[#262626]" : ""
                  }
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-4 max-h-[70vh]">
              <div
                className={`rounded-lg border p-4 ${
                  isDarkMode
                    ? "bg-white border-gray-200"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2 rounded-lg ${
                      isDarkMode ? "bg-gray-100" : "bg-gray-100"
                    }`}
                  >
                    <FileText
                      className={`h-6 w-6 ${
                        isDarkMode ? "text-gray-700" : "text-gray-700"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-lg font-bold mb-2 ${
                        isDarkMode ? "text-gray-900" : "text-gray-900"
                      }`}
                    >
                      {viewingTestCase.toolName ||
                        viewingTestCase.functionName ||
                        viewingTestCase.name}
                    </h3>
                    <p
                      className={`text-sm mb-3 ${
                        isDarkMode ? "text-gray-600" : "text-gray-600"
                      }`}
                    >
                      Test Case ID: {viewingTestCase.id}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium capitalize ${
                          viewingTestCase.status === "applicable"
                            ? "bg-green-100 text-green-800"
                            : viewingTestCase.status === "not tested"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {viewingTestCase.status}
                      </span>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          viewingTestCase.passFail === "not vulnerable"
                            ? "bg-green-100 text-green-800"
                            : viewingTestCase.passFail === "vulnerable"
                            ? "bg-red-100 text-red-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {viewingTestCase.passFail}
                      </span>
                      {viewingTestCase.result && (
                        <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                          {viewingTestCase.result}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-lg border p-4 ${
                  isDarkMode
                    ? "bg-white border-gray-200"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2 rounded-lg ${
                      isDarkMode ? "bg-gray-100" : "bg-gray-100"
                    }`}
                  >
                    <Info
                      className={`h-6 w-6 ${
                        isDarkMode ? "text-gray-700" : "text-gray-700"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`font-bold mb-2 ${
                        isDarkMode ? "text-gray-900" : "text-gray-900"
                      }`}
                    >
                      Description
                    </h3>
                    <p
                      className={`text-sm ${
                        isDarkMode ? "text-gray-700" : "text-gray-700"
                      }`}
                    >
                      {viewingTestCase.description || "NA"}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-lg border p-4 ${
                  isDarkMode
                    ? "bg-white border-gray-200"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2 rounded-lg ${
                      isDarkMode ? "bg-gray-100" : "bg-gray-100"
                    }`}
                  >
                    <Building
                      className={`h-6 w-6 ${
                        isDarkMode ? "text-gray-700" : "text-gray-700"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`font-bold mb-3 ${
                        isDarkMode ? "text-gray-900" : "text-gray-900"
                      }`}
                    >
                      Additional Information
                    </h3>
                    <div className="space-y-2">
                      {viewingTestCase.createdBy && (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                          <span
                            className={`text-sm ${
                              isDarkMode ? "text-gray-700" : "text-gray-700"
                            }`}
                          >
                            Created By:{" "}
                            <span className="font-medium">
                              {viewingTestCase.createdBy}
                            </span>
                          </span>
                        </div>
                      )}
                      {viewingTestCase.updatedBy && (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                          <span
                            className={`text-sm ${
                              isDarkMode ? "text-gray-700" : "text-gray-700"
                            }`}
                          >
                            Updated By:{" "}
                            <span className="font-medium">
                              {viewingTestCase.updatedBy}
                            </span>
                          </span>
                        </div>
                      )}
                      {viewingTestCase.toolName && (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                          <span
                            className={`text-sm ${
                              isDarkMode ? "text-gray-700" : "text-gray-700"
                            }`}
                          >
                            Tool Name:{" "}
                            <span className="font-medium">
                              {viewingTestCase.toolName}
                            </span>
                          </span>
                        </div>
                      )}
                      {viewingTestCase.smartContractFile && (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                          <span
                            className={`text-sm ${
                              isDarkMode ? "text-gray-700" : "text-gray-700"
                            }`}
                          >
                            Smart Contract File:{" "}
                            <span className="font-medium">
                              {viewingTestCase.smartContractFile}
                            </span>
                          </span>
                        </div>
                      )}
                      {viewingTestCase.functionName && (
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                          <span
                            className={`text-sm ${
                              isDarkMode ? "text-gray-700" : "text-gray-700"
                            }`}
                          >
                            Function Name:{" "}
                            <span className="font-medium">
                              {viewingTestCase.functionName}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-lg border p-4 ${
                  isDarkMode
                    ? "bg-white border-gray-200"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2 rounded-lg ${
                      isDarkMode ? "bg-gray-100" : "bg-gray-100"
                    }`}
                  >
                    <FileIcon
                      className={`h-6 w-6 ${
                        isDarkMode ? "text-gray-700" : "text-gray-700"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`font-bold mb-2 ${
                        isDarkMode ? "text-gray-900" : "text-gray-900"
                      }`}
                    >
                      POCs (Proof of Concept)
                    </h3>
                    {pocPreview ? (
                      typeof pocPreview === "string" &&
                      pocPreview.startsWith("data:") ? (
                        <img
                          src={pocPreview}
                          alt="POC Preview"
                          className="max-w-full h-auto max-h-48 rounded-md border border-gray-200 mt-2"
                        />
                      ) : (
                        <p
                          className={`text-sm ${
                            isDarkMode ? "text-gray-700" : "text-gray-700"
                          }`}
                        >
                          File: {pocPreview}
                        </p>
                      )
                    ) : (
                      <p
                        className={`text-sm ${
                          isDarkMode ? "text-gray-700" : "text-gray-700"
                        }`}
                      >
                        NA
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`shrink-0 border-t pt-4 mt-4 flex justify-end ${
                isDarkMode ? "border-[#262626]" : "border-gray-200"
              }`}
            >
              <Button
                type="button"
                variant="dark"
                onClick={() => onOpenChange(false)}
                className="min-w-[100px]"
              >
                Close
              </Button>
            </div>
          </>
        ) : (
          <>
            <DialogHeader className="shrink-0">
              <DialogTitle className={isDarkMode ? "text-[#f5f5f5]" : ""}>
                {editingCategory === "static-analysis"
                  ? editingId
                    ? "Edit Scanner Result"
                    : "Upload Scanner Result"
                  : editingCategory === "dynamic-analysis"
                  ? editingId
                    ? "Edit Manual Analysis"
                    : "Add Manual Analysis"
                  : editingId
                  ? "Edit Checklist"
                  : "Add Checklist"}
              </DialogTitle>
              <DialogDescription
                className={isDarkMode ? "text-[#a3a3a3]" : ""}
              >
                {editingId
                  ? editingCategory === "static-analysis"
                    ? "Update the scanner result details below."
                    : editingCategory === "dynamic-analysis"
                    ? "Update the manual analysis details below."
                    : "Update the checklist item details below."
                  : editingCategory === "static-analysis"
                  ? "Upload scanner result by filling in the details below."
                  : editingCategory === "dynamic-analysis"
                  ? "Add manual analysis by filling in the details below."
                  : "Create a new checklist item by filling in the details below."}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={onSubmit} className="flex flex-col" noValidate>
              <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto px-2 pb-6">
                {editingCategory === "static-analysis" ? (
                  <>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="toolName"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Tool Name *
                      </Label>
                      <Input
                        id="toolName"
                        placeholder="Enter tool name"
                        value={formData.toolName}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            toolName: e.target.value,
                          })
                        }
                        required
                        disabled={isViewMode}
                        className={
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : ""
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="smartContractFile"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Smart Contract File *
                      </Label>
                      <Input
                        id="smartContractFile"
                        type="text"
                        placeholder="Enter smart contract file name or path"
                        value={formData.smartContractFile}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            smartContractFile: e.target.value,
                          })
                        }
                        required
                        disabled={isViewMode}
                        className={
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : ""
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="description"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Description
                      </Label>
                      <textarea
                        id="description"
                        placeholder="Enter description"
                        value={formData.description}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            description: e.target.value,
                          })
                        }
                        rows={4}
                        className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : "border-input bg-background"
                        }`}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="pocs"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        POCs (File)
                      </Label>
                      <Input
                        id="pocs"
                        type="file"
                        accept="*/*"
                        onChange={handleFileChange}
                        className={`cursor-pointer ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : ""
                        }`}
                      />
                      {pocPreview && (
                        <div className="mt-2">
                          {typeof pocPreview === "string" &&
                          pocPreview.startsWith("data:") ? (
                            <img
                              src={pocPreview}
                              alt="POC Preview"
                              className={`max-w-full h-auto max-h-48 rounded-md border ${
                                isDarkMode ? "border-[#262626]" : "border-input"
                              }`}
                            />
                          ) : (
                            <p
                              className={`text-sm ${
                                isDarkMode
                                  ? "text-[#e5e5e5]"
                                  : "text-foreground"
                              }`}
                            >
                              File: {pocPreview}
                            </p>
                          )}
                          {!isViewMode && (
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              className="mt-2"
                              onClick={handleFileRemove}
                            >
                              Remove File
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                ) : editingCategory === "dynamic-analysis" ? (
                  <>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="smartContract"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Smart Contract *
                      </Label>
                      <Input
                        id="smartContract"
                        placeholder="Enter smart contract name"
                        value={formData.smartContract}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            smartContract: e.target.value,
                          })
                        }
                        required
                        disabled={isViewMode}
                        className={
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : ""
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="functionName"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Function Name *
                      </Label>
                      <Input
                        id="functionName"
                        placeholder="Enter function name"
                        value={formData.functionName}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            functionName: e.target.value,
                          })
                        }
                        required
                        disabled={isViewMode}
                        className={
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : ""
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="accessSpecifier"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Access Specifier *
                      </Label>
                      <Input
                        id="accessSpecifier"
                        placeholder="Enter access specifier"
                        value={formData.accessSpecifier}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            accessSpecifier: e.target.value,
                          })
                        }
                        required
                        disabled={isViewMode}
                        className={
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : ""
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="result"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Result *
                      </Label>
                      <select
                        id="result"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.result}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            result: e.target.value as
                              | "positive"
                              | "negative"
                              | "informational"
                              | "not applicable",
                          })
                        }
                        required
                      >
                        <option value="positive">Positive</option>
                        <option value="negative">Negative</option>
                        <option value="informational">Informational</option>
                        <option value="not applicable">Not Applicable</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="additionalModifiers"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Additional Modifiers *
                      </Label>
                      <Input
                        id="additionalModifiers"
                        placeholder="Enter additional modifiers"
                        value={formData.additionalModifiers}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            additionalModifiers: e.target.value,
                          })
                        }
                        required
                        disabled={isViewMode}
                        className={
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : ""
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="inputParameters"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Input Parameters *
                      </Label>
                      <Input
                        id="inputParameters"
                        placeholder="Enter input parameters"
                        value={formData.inputParameters}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            inputParameters: e.target.value,
                          })
                        }
                        required
                        disabled={isViewMode}
                        className={
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : ""
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="secure"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Secure *
                      </Label>
                      <select
                        id="secure"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.secure}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            secure: e.target.value as "yes" | "no",
                          })
                        }
                        required
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="functionCode"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Function Code *
                      </Label>
                      <textarea
                        id="functionCode"
                        placeholder="Enter function code"
                        value={formData.functionCode}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            functionCode: e.target.value,
                          })
                        }
                        rows={4}
                        required
                        disabled={isViewMode}
                        className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : "border-input bg-background"
                        }`}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="description"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Description *
                      </Label>
                      <textarea
                        id="description"
                        placeholder="Enter description"
                        value={formData.description}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            description: e.target.value,
                          })
                        }
                        rows={4}
                        required
                        disabled={isViewMode}
                        className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : "border-input bg-background"
                        }`}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="observation"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Observation *
                      </Label>
                      <textarea
                        id="observation"
                        placeholder="Enter observation"
                        value={formData.observation}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            observation: e.target.value,
                          })
                        }
                        rows={4}
                        required
                        disabled={isViewMode}
                        className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : "border-input bg-background"
                        }`}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="location"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Location *
                      </Label>
                      <textarea
                        id="location"
                        placeholder="Enter location"
                        value={formData.location}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            location: e.target.value,
                          })
                        }
                        rows={4}
                        required
                        disabled={isViewMode}
                        className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : "border-input bg-background"
                        }`}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="remediation"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Remediation *
                      </Label>
                      <textarea
                        id="remediation"
                        placeholder="Enter remediation"
                        value={formData.remediation}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            remediation: e.target.value,
                          })
                        }
                        rows={4}
                        required
                        disabled={isViewMode}
                        className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : "border-input bg-background"
                        }`}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="reference"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Reference *
                      </Label>
                      <textarea
                        id="reference"
                        placeholder="Enter reference"
                        value={formData.reference}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            reference: e.target.value,
                          })
                        }
                        rows={4}
                        required
                        disabled={isViewMode}
                        className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : "border-input bg-background"
                        }`}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="reentrancy"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Reentrancy *
                      </Label>
                      <select
                        id="reentrancy"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.reentrancy}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            reentrancy: e.target.value as
                              | "vulnerable"
                              | "not vulnerable"
                              | "not applicable",
                          })
                        }
                        required
                        disabled={isViewMode}
                      >
                        <option value="vulnerable">Vulnerable</option>
                        <option value="not vulnerable">Not Vulnerable</option>
                        <option value="not applicable">Not Applicable</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="accessControl"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Access Control *
                      </Label>
                      <select
                        id="accessControl"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.accessControl}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            accessControl: e.target.value as
                              | "vulnerable"
                              | "not vulnerable"
                              | "not applicable",
                          })
                        }
                        required
                        disabled={isViewMode}
                      >
                        <option value="vulnerable">Vulnerable</option>
                        <option value="not vulnerable">Not Vulnerable</option>
                        <option value="not applicable">Not Applicable</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="arithmetic"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Arithmetic *
                      </Label>
                      <select
                        id="arithmetic"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.arithmetic}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            arithmetic: e.target.value as
                              | "vulnerable"
                              | "not vulnerable"
                              | "not applicable",
                          })
                        }
                        required
                        disabled={isViewMode}
                      >
                        <option value="vulnerable">Vulnerable</option>
                        <option value="not vulnerable">Not Vulnerable</option>
                        <option value="not applicable">Not Applicable</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="businessLogic"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Business Logic *
                      </Label>
                      <select
                        id="businessLogic"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.businessLogic}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            businessLogic: e.target.value as
                              | "vulnerable"
                              | "not vulnerable"
                              | "not applicable",
                          })
                        }
                        required
                        disabled={isViewMode}
                      >
                        <option value="vulnerable">Vulnerable</option>
                        <option value="not vulnerable">Not Vulnerable</option>
                        <option value="not applicable">Not Applicable</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="denialOfService"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Denial of Service *
                      </Label>
                      <select
                        id="denialOfService"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.denialOfService}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            denialOfService: e.target.value as
                              | "vulnerable"
                              | "not vulnerable"
                              | "not applicable",
                          })
                        }
                        required
                        disabled={isViewMode}
                      >
                        <option value="vulnerable">Vulnerable</option>
                        <option value="not vulnerable">Not Vulnerable</option>
                        <option value="not applicable">Not Applicable</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="timeManipulation"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Time Manipulation *
                      </Label>
                      <select
                        id="timeManipulation"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.timeManipulation}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            timeManipulation: e.target.value as
                              | "vulnerable"
                              | "not vulnerable"
                              | "not applicable",
                          })
                        }
                        required
                        disabled={isViewMode}
                      >
                        <option value="vulnerable">Vulnerable</option>
                        <option value="not vulnerable">Not Vulnerable</option>
                        <option value="not applicable">Not Applicable</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="name"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Test Case Name *
                      </Label>
                      <Input
                        id="name"
                        placeholder="Enter test case name"
                        value={formData.name}
                        onChange={(e) =>
                          onFormDataChange({ ...formData, name: e.target.value })
                        }
                        required
                        disabled={isViewMode}
                        className={
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : ""
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="status"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Status *
                      </Label>
                      <select
                        id="status"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.status}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            status: e.target.value as
                              | "not tested"
                              | "applicable"
                              | "not display NA",
                          })
                        }
                        required
                        disabled={isViewMode}
                      >
                        <option value="not tested">Not Tested</option>
                        <option value="applicable">Applicable</option>
                        <option value="not display NA">Not Display NA</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="passFail"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Pass/Fail *
                      </Label>
                      <select
                        id="passFail"
                        className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : "border-input bg-background"
                        }`}
                        value={formData.passFail}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            passFail: e.target.value as
                              | "not vulnerable"
                              | "vulnerable"
                              | "Informational"
                              | "observational",
                          })
                        }
                        required
                        disabled={isViewMode}
                      >
                        <option value="not vulnerable">Not Vulnerable</option>
                        <option value="vulnerable">Vulnerable</option>
                        <option value="Informational">Informational</option>
                        <option value="observational">Observational</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="description"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        Description
                      </Label>
                      <textarea
                        id="description"
                        placeholder="Enter description"
                        value={formData.description}
                        onChange={(e) =>
                          onFormDataChange({
                            ...formData,
                            description: e.target.value,
                          })
                        }
                        rows={4}
                        disabled={isViewMode}
                        className={`flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5] placeholder:text-[#737373]"
                            : "border-input bg-background"
                        }`}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label
                        htmlFor="pocs"
                        className={isDarkMode ? "text-[#e5e5e5]" : ""}
                      >
                        POCs (File)
                      </Label>
                      <Input
                        id="pocs"
                        type="file"
                        accept="*/*"
                        disabled={isViewMode}
                        onChange={handleFileChange}
                        className={`cursor-pointer ${
                          isDarkMode
                            ? "bg-[#171717] border-[#262626] text-[#e5e5e5]"
                            : ""
                        }`}
                      />
                      {pocPreview && (
                        <div className="mt-2">
                          {typeof pocPreview === "string" &&
                          pocPreview.startsWith("data:") ? (
                            <img
                              src={pocPreview}
                              alt="POC Preview"
                              className={`max-w-full h-auto max-h-48 rounded-md border ${
                                isDarkMode ? "border-[#262626]" : "border-input"
                              }`}
                            />
                          ) : (
                            <p
                              className={`text-sm ${
                                isDarkMode
                                  ? "text-[#e5e5e5]"
                                  : "text-foreground"
                              }`}
                            >
                              File: {pocPreview}
                            </p>
                          )}
                          {!isViewMode && (
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              className="mt-2"
                              onClick={handleFileRemove}
                            >
                              Remove File
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
              <DialogFooter
                className={`shrink-0 border-t pt-4 mt-4 flex justify-end gap-2 ${
                  isDarkMode ? "border-[#262626] bg-[#171717]" : "bg-[#f5f5f5]"
                }`}
              >
                {isViewMode ? (
                  <Button
                    type="button"
                    variant="dark"
                    onClick={() => onOpenChange(false)}
                  >
                    Close
                  </Button>
                ) : (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onOpenChange(false)}
                      className={
                        isDarkMode
                          ? "border-[#262626] text-[#e5e5e5] hover:bg-[#262626]"
                          : ""
                      }
                    >
                      Cancel
                    </Button>
                    <Button type="submit" variant="dark">
                      {editingId ? "Update" : "Add"}
                    </Button>
                  </>
                )}
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

