import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'
import { type GRN } from './grnTypes'

const styles = StyleSheet.create({
  page: {
    padding: 24,
    fontSize: 10
  },
  header: {
    fontSize: 16,
    marginBottom: 12,
    fontWeight: 'bold'
  },
  section: {
    marginBottom: 10
  },
  row: {
    flexDirection: 'row',
    borderBottom: '1 solid #eee',
    paddingVertical: 4
  },
  col: {
    flex: 1
  },
  tableHeader: {
    fontWeight: 'bold'
  }
})

export const GRNPdfDocument = ({ grn }: { grn: GRN }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.header}>Goods Receipt Note (GRN)</Text>

      <View style={styles.section}>
        <Text>GRN No: {grn.grnNumber}</Text>
        <Text>Supplier: {grn.supplierName}</Text>
        <Text>Purchase Order: {grn.purchaseOrderNumber}</Text>
        <Text>Received Date: {grn.receivedDate}</Text>
        <Text>Warehouse: {grn.warehouseLocation}</Text>
        <Text>Status: {grn.status}</Text>
      </View>

      <View style={[styles.row, styles.tableHeader]}>
        <Text style={styles.col}>Product</Text>
        <Text style={styles.col}>Ordered</Text>
        <Text style={styles.col}>Received</Text>
        <Text style={styles.col}>Accepted</Text>
        <Text style={styles.col}>Rejected</Text>
      </View>

      {grn.items.map((item, index) => (
        <View key={index} style={styles.row}>
          <Text style={styles.col}>{item.productName}</Text>
          <Text style={styles.col}>{item.orderedQuantity}</Text>
          <Text style={styles.col}>{item.receivedQuantity}</Text>
          <Text style={styles.col}>{item.acceptedQuantity}</Text>
          <Text style={styles.col}>{item.rejectedQuantity}</Text>
        </View>
      ))}

      <View style={{ marginTop: 20 }}>
        <Text>Received By: {grn.receivedBy}</Text>
        <Text>Notes: {grn.notes || '-'}</Text>
      </View>
    </Page>
  </Document>
)
