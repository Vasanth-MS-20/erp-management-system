import { PDFDownloadLink } from '@react-pdf/renderer'
import { Button } from '@/components/ui/button'
import { type GRN } from './grnTypes'
import { GRNPdfDocument } from './GRNPdfDocument'

export const DownloadGRNPdfButton = ({ grn }: { grn: GRN }) => {
  return (
    <PDFDownloadLink
      document={<GRNPdfDocument grn={grn} />}
      fileName={`GRN-${grn.grnNumber}.pdf`}
    >
      {({ loading }) => (
        <Button size="sm" variant="outline">
          {loading ? 'Preparing...' : 'Download PDF'}
        </Button>
      )}
    </PDFDownloadLink>
  )
}
