import {
  Document,
  Page,
  Text,
  View,
  StyleSheet
} from '@react-pdf/renderer'
import { type Invoice } from './invoiceTypes'
import { formatDate } from '@/utils/formatDate'

const styles = StyleSheet.create({
  page: {
    padding: 32,
    fontSize: 10,
    fontFamily: 'Helvetica'
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24
  },
  company: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  invoiceTitle: {
    fontSize: 20,
    fontWeight: 'bold'
  },

  section: {
    marginBottom: 16
  },

  table: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#ccc'
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    padding: 6
  },
  colLabel: {
    width: '70%'
  },
  colValue: {
    width: '30%',
    textAlign: 'right'
  },

  total: {
    fontSize: 12,
    fontWeight: 'bold'
  },

  footer: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 9,
    color: 'gray'
  }
})

export const InvoicePdfDocument = ({ invoice }: { invoice: Invoice }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.company}>ERP MANAGEMENT SYSTEM</Text>
          <Text>Chennai, India</Text>
          <Text>support@erp.com</Text>
        </View>

        <View>
          <Text style={styles.invoiceTitle}>INVOICE</Text>
          <Text>Invoice #: {invoice.invoiceNumber}</Text>
          <Text>Date: {formatDate(invoice.createdAt, 'date')}</Text>
        </View>
      </View>

      {/* CUSTOMER */}
      <View style={styles.section}>
        <Text>Bill To:</Text>
        <Text>{invoice.customerName}</Text>
      </View>

      {/* SUMMARY */}
      <View style={styles.table}>
        <View style={styles.row}>
          <Text style={styles.colLabel}>Invoice Number</Text>
          <Text style={styles.colValue}>{invoice.invoiceNumber}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.colLabel}>Customer</Text>
          <Text style={styles.colValue}>{invoice.customerName}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.colLabel}>Invoice Date</Text>
          <Text style={styles.colValue}>{invoice.createdAt}</Text>
        </View>

        <View style={styles.row}>
          <Text style={[styles.colLabel, styles.total]}>Total Amount</Text>
          <Text style={[styles.colValue, styles.total]}>
            ₹ {invoice.totalAmount}
          </Text>
        </View>
      </View>

      {/* FOOTER */}
      <Text style={styles.footer}>
        This is a system generated invoice.  
        Thank you for your business. 
      </Text>
    </Page>
  </Document>
)
