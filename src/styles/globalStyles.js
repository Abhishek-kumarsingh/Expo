/**
 * globalStyles.js
 */

import { StyleSheet } from 'react-native';
import colors from '../constants/colors';
import dimensions from '../constants/dimensions';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenContainer: {
    flex: 1,
    padding: dimensions.padding.medium,
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius.medium,
    padding: dimensions.padding.medium,
    marginBottom: dimensions.margin.medium,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  title: {
    fontSize: dimensions.fontSize.xlarge,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: dimensions.margin.medium,
  },
  subtitle: {
    fontSize: dimensions.fontSize.large,
    fontWeight: '600',
    color: colors.text,
    marginBottom: dimensions.margin.small,
  },
  text: {
    fontSize: dimensions.fontSize.medium,
    color: colors.text,
  },
  textSecondary: {
    fontSize: dimensions.fontSize.medium,
    color: colors.textSecondary,
  },
  textSmall: {
    fontSize: dimensions.fontSize.small,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: dimensions.margin.medium,
  },
});

