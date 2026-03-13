import SvgIcon, { SvgIconProps } from "@mui/material/SvgIcon";

interface CustomSvgIconProps extends SvgIconProps {
  viewBox?: string;
  children: React.ReactNode;
}

export default function CustomSvgIcon({
  viewBox = "0 0 24 24",
  children,
  ...props
}: CustomSvgIconProps) {
  return (
    <SvgIcon viewBox={viewBox} {...props}>
      {children}
    </SvgIcon>
  );
}
