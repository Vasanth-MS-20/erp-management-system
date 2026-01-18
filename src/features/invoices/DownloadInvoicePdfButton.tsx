import { PDFDownloadLink } from "@react-pdf/renderer";
import { Button } from "@/components/ui/button";
import { type Invoice } from "./invoiceTypes";
import { InvoicePdfDocument } from "./InvoicePdfDocument";

export const DownloadInvoicePdfButton = ({ invoice }: { invoice: Invoice }) => (
  <PDFDownloadLink
    document={<InvoicePdfDocument invoice={invoice} />}
    fileName={`${invoice.invoiceNumber}.pdf`}
  >
    {({ loading }) => (
      <Button size="sm" variant="outline">
        {loading ? "Preparing..." : "Download PDF"}
      </Button>
    )}
  </PDFDownloadLink>
);
