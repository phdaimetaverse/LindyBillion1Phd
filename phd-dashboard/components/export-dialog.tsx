"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Download,
  FileText,
  FileSpreadsheet,
  FileImage,
  Calendar,
  CheckCircle,
  Loader2
} from "lucide-react"

const exportOptions = [
  {
    id: "kpis",
    label: "KPI Metrics",
    description: "Revenue, users, reviews, and performance metrics",
    icon: FileText
  },
  {
    id: "charts",
    label: "Chart Data",
    description: "All chart data and visualizations",
    icon: FileImage
  },
  {
    id: "reviews",
    label: "Literature Reviews",
    description: "Complete review data and metadata",
    icon: FileText
  },
  {
    id: "users",
    label: "User Analytics",
    description: "User growth, retention, and activity data",
    icon: FileSpreadsheet
  },
  {
    id: "institutions",
    label: "Institution Data",
    description: "Partner institutions and collaboration metrics",
    icon: FileSpreadsheet
  }
]

export function ExportDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [format, setFormat] = useState("pdf")
  const [dateRange, setDateRange] = useState("last-30-days")
  const [isExporting, setIsExporting] = useState(false)
  const [exportProgress, setExportProgress] = useState(0)
  const [exportComplete, setExportComplete] = useState(false)

  const handleOptionChange = (optionId: string, checked: boolean) => {
    if (checked) {
      setSelectedOptions([...selectedOptions, optionId])
    } else {
      setSelectedOptions(selectedOptions.filter(id => id !== optionId))
    }
  }

  const handleExport = async () => {
    setIsExporting(true)
    setExportProgress(0)
    
    // Simulate export progress
    const intervals = [20, 40, 60, 80, 100]
    for (let i = 0; i < intervals.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500))
      setExportProgress(intervals[i])
    }
    
    setIsExporting(false)
    setExportComplete(true)
    
    // Reset after 2 seconds
    setTimeout(() => {
      setExportComplete(false)
      setIsOpen(false)
      setSelectedOptions([])
      setExportProgress(0)
    }, 2000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90">
          <Download className="h-4 w-4 mr-2" />
          Export Data
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-card/95 backdrop-blur-sm border-0 premium-shadow-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Download className="w-5 h-5 text-primary" />
            Export Dashboard Data
          </DialogTitle>
          <DialogDescription>
            Select the data you want to export and choose your preferred format.
          </DialogDescription>
        </DialogHeader>

        {!isExporting && !exportComplete && (
          <div className="space-y-6 py-4">
            {/* Data Selection */}
            <div className="space-y-4">
              <Label className="text-base font-medium">Select Data to Export</Label>
              <div className="grid grid-cols-1 gap-3">
                {exportOptions.map((option) => (
                  <div key={option.id} className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                    <Checkbox
                      id={option.id}
                      checked={selectedOptions.includes(option.id)}
                      onCheckedChange={(checked) => handleOptionChange(option.id, checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <option.icon className="w-4 h-4 text-muted-foreground" />
                        <Label htmlFor={option.id} className="font-medium cursor-pointer">
                          {option.label}
                        </Label>
                      </div>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Format Selection */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Export Format</Label>
              <RadioGroup value={format} onValueChange={setFormat} className="grid grid-cols-3 gap-4">
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-muted/30">
                  <RadioGroupItem value="pdf" id="pdf" />
                  <Label htmlFor="pdf" className="cursor-pointer flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    PDF Report
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-muted/30">
                  <RadioGroupItem value="excel" id="excel" />
                  <Label htmlFor="excel" className="cursor-pointer flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4" />
                    Excel
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-muted/30">
                  <RadioGroupItem value="csv" id="csv" />
                  <Label htmlFor="csv" className="cursor-pointer flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4" />
                    CSV
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Date Range */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="bg-muted/50 border-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-7-days">Last 7 days</SelectItem>
                  <SelectItem value="last-30-days">Last 30 days</SelectItem>
                  <SelectItem value="last-90-days">Last 90 days</SelectItem>
                  <SelectItem value="last-year">Last year</SelectItem>
                  <SelectItem value="all-time">All time</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Summary */}
            {selectedOptions.length > 0 && (
              <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                <Label className="text-sm font-medium">Export Summary</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedOptions.map((optionId) => {
                    const option = exportOptions.find(o => o.id === optionId)
                    return (
                      <Badge key={optionId} variant="secondary" className="text-xs">
                        {option?.label}
                      </Badge>
                    )
                  })}
                </div>
                <p className="text-xs text-muted-foreground">
                  Format: {format.toUpperCase()} • Range: {dateRange.replace('-', ' ')}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Export Progress */}
        {isExporting && (
          <div className="space-y-4 py-8">
            <div className="text-center space-y-2">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
              <p className="font-medium">Generating Export...</p>
              <p className="text-sm text-muted-foreground">
                Processing {selectedOptions.length} data sources
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{exportProgress}%</span>
              </div>
              <Progress value={exportProgress} className="h-2" />
            </div>
          </div>
        )}

        {/* Export Complete */}
        {exportComplete && (
          <div className="space-y-4 py-8 text-center">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
            <div className="space-y-2">
              <p className="font-medium text-lg">Export Complete!</p>
              <p className="text-sm text-muted-foreground">
                Your dashboard data has been exported successfully.
              </p>
            </div>
          </div>
        )}

        <DialogFooter>
          {!isExporting && !exportComplete && (
            <>
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleExport}
                disabled={selectedOptions.length === 0}
                className="bg-primary hover:bg-primary/90"
              >
                <Download className="w-4 h-4 mr-2" />
                Export {selectedOptions.length > 0 && `(${selectedOptions.length})`}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
