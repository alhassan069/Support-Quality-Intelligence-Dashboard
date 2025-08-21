"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Table } from "lucide-react"
import { format } from "date-fns"

interface ExportControlsProps {
  selectedDate: Date
  reportType: string
  dateRange: { from: Date | undefined; to: Date | undefined }
}

export function ExportControls({ selectedDate, reportType, dateRange }: ExportControlsProps) {
  const handleExportPDF = () => {
    // Mock PDF export
    const filename = `support-report-${reportType}-${format(selectedDate, "yyyy-MM-dd")}.pdf`
    console.log(`Exporting PDF: ${filename}`)
    // In real implementation, this would generate and download a PDF
    alert(`PDF export initiated: ${filename}`)
  }

  const handleExportCSV = () => {
    // Mock CSV export
    const filename = `support-data-${reportType}-${format(selectedDate, "yyyy-MM-dd")}.csv`
    console.log(`Exporting CSV: ${filename}`)
    // In real implementation, this would generate and download a CSV
    alert(`CSV export initiated: ${filename}`)
  }

  const getDateRangeText = () => {
    if (reportType === "daily") {
      return format(selectedDate, "PPP")
    }
    if (dateRange.from && dateRange.to) {
      return `${format(dateRange.from, "MMM dd")} - ${format(dateRange.to, "MMM dd, yyyy")}`
    }
    return "Date range not selected"
  }

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div>
              <h4 className="text-sm font-medium text-card-foreground">Export Report</h4>
              <p className="text-xs text-muted-foreground">{getDateRangeText()}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportPDF}
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <FileText className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
            >
              <Table className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
