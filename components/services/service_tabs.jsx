import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import theme from "@/ui/Theme/theme";
import { Slide, Zoom } from "react-awesome-reveal";


function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3, backgroundColor: theme.palette.core.light }}>
          {children}
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export function ServiceTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    
  };

  return (
    <Box className=" mx-4 my-32 md:mx-[18rem] w-auto">
      <Box>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab
            style={{
              indicatorColor:"#e5e7eb" ,
            }}
            indicatorColor="#e5e7eb"
            className="!LabelStandard-R"
            sx={value === 0 && { backgroundColor: theme.palette.core.light }}
            label="درمان اضطراب"
            {...a11yProps(0)}
          />
          <Tab
            className="!LabelStandard-R"
            sx={value === 1 && { backgroundColor: theme.palette.core.light }}
            label="درمان استرس"
            {...a11yProps(1)}
          />
          <Tab
            className="!LabelStandard-R"
            sx={value === 2 && { backgroundColor: theme.palette.core.light }}
            label="سایر درمان ها"
            {...a11yProps(2)}
          />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <Box
          sx={{
            backgroundColor: theme.palette.core.light,
          }}
          dir="rtl"
          className="w-full p-6 h-[43rem] lg:h-[20rem] flex gap-8 flex-wrap  lg:flex-nowrap"
        >
          <Image
            className="  w-[14rem] h-[18rem]  mb-2"
            src="/images/psychologist.jpg"
            width="701"
            height="913"
            alt="service-tab"
          />
          <Box>
            <Slide direction="up">
              <Typography className=" !LabelLarge-S">
                چگونه درمان می تواند به شما کمک کند؟یک
              </Typography>
            </Slide>
            <Zoom>
              <Typography
                sx={{
                  color: theme.palette.Base.grey,
                }}
                className="!LabelStandard-R text-justify !mt-4"
              >
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
                می باشد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه
                روزنامه و مجله می باشد. لورم ایپسوم متن ساختگی با تولید سادگی
                نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و
                متون بلکه روزنامه و مجله می باشد.
              </Typography>
            </Zoom>
          </Box>
        </Box>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Box
          sx={{
            backgroundColor: theme.palette.core.light,
          }}
          dir="rtl"
          className="ww-full p-6 h-[43rem] md:h-[20rem] flex gap-8 flex-wrap md:flex-nowrap"
        >
          <Image
            className="  w-[14rem] h-[18rem]  mb-2"
            src="/images/psychologist.jpg"
            width="701"
            height="913"
            alt="service-tab"
          />
          <Box>
            <Slide direction="up">
              <Typography className=" !LabelLarge-S">
                چگونه درمان می تواند به شما کمک کند؟دو
              </Typography>
            </Slide>
            <Zoom>
              <Typography
                sx={{
                  color: theme.palette.Base.grey,
                }}
                className="!LabelStandard-R text-justify !mt-4"
              >
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
                می باشد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه
                روزنامه و مجله می باشد. لورم ایپسوم متن ساختگی با تولید سادگی
                نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و
                متون بلکه روزنامه و مجله می باشد.
              </Typography>
            </Zoom>
          </Box>
        </Box>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Box
          sx={{
            backgroundColor: theme.palette.core.light,
          }}
          dir="rtl"
          className="ww-full p-6 h-[43rem] md:h-[20rem] flex gap-8 flex-wrap md:flex-nowrap"
        >
          <Image
            className="  w-[14rem] h-[18rem]  mb-2"
            src="/images/psychologist.jpg"
            width="701"
            height="913"
            alt="service-tab"
          />
          <Box>
            <Slide direction="up">
              <Typography className=" !LabelLarge-S">
                چگونه درمان می تواند به شما کمک کند؟سه
              </Typography>
            </Slide>
            <Zoom>
              <Typography
                sx={{
                  color: theme.palette.Base.grey,
                }}
                className="!LabelStandard-R text-justify !mt-4"
              >
                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
                می باشد. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
                چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه
                روزنامه و مجله می باشد. لورم ایپسوم متن ساختگی با تولید سادگی
                نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و
                متون بلکه روزنامه و مجله می باشد.
              </Typography>
            </Zoom>
          </Box>
        </Box>
      </CustomTabPanel>
    </Box>
  );
}
