import styled from "styled-components";
import AWSIcon from "../../assets/images/skill_aws.svg";
import FrontEndDevelopmentIcon from "../../assets/images/skill_front_end_development.svg";
import OtherTechnologiesIcon from "../../assets/images/skill_other_technologies.svg";
import WebDevelopmentIcon from "../../assets/images/skill_web_devolopment.svg";
import SectionTitle from "../SectionTitle/SectionTitle";

const SkillsContainer = styled.section`
  padding: 48px 0;

  @media screen and (min-width: 426px) {
    padding: 72px 40px;
  }

  @media screen and (min-width: 992px) {
    padding: 80px 119px;
    max-width: 1366px;
    margin: 0 auto;
  }
`;

const NewSectionTitle = styled(SectionTitle)`
  margin-bottom: 64px;

  @media screen and (min-width: 426px) {
    margin-bottom: 104px;
  }

  @media screen and (min-width: 992px) {
    margin-bottom: 120px;
  }
`;

const SkillItemsContainer = styled.div`
  display: grid;
  grid-template-rows: auto auto auto auto;
  grid-row-gap: 56px;
  justify-items: center;

  @media screen and (min-width: 426px) {
    grid-template-rows: 1fr 1fr;
    grid-template-columns: 1fr 1fr;
    grid-gap: 80px;
  }

  @media screen and (min-width: 992px) {
    grid-template-rows: auto;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    grid-gap: 24px;
  }
`;

const SkillItem = styled.div`
  font-family: "Fira Code", monospace;
  text-align: center;
  max-width: 264px;
`;

const SkillImage = styled.img`
  height: 80px;
  width: 80px;
  margin-bottom: 24px;

  @media screen and (min-width: 426px) {
    height: 88px;
    width: 88px;
  }

  @media screen and (min-width: 992px) {
    height: 96px;
    width: 96px;
  }
`;

const SkillTitle = styled.h3`
  color: ${(props) => props.theme.secondary};
  font-size: 16px;
  font-weight: 600;
  line-height: 28px;
  margin-top: 0;
  margin-bottom: 16px;

  @media screen and (min-width: 426px) {
    font-size: 18px;
    line-height: 24px;
  }
`;

const SkillBody = styled.p`
  color: white;
  font-size: 14px;
  line-height: 24px;
  margin: 0;

  @media screen and (min-width: 426px) {
    font-size: 16px;
  }
`;

const renderImage = (number) => {
  switch (number) {
    case 0:
      return <SkillImage alt="" width={96} height={96} src={WebDevelopmentIcon} />;
    case 1:
      return <SkillImage alt="" width={96} height={96} src={FrontEndDevelopmentIcon} />;
    case 2:
      return <SkillImage alt="" width={96} height={96} src={AWSIcon} />;
    case 3:
      return <SkillImage alt="" width={96} height={96} src={OtherTechnologiesIcon} />;
    default:
      return <SkillImage alt="" width={96} height={96} src={WebDevelopmentIcon} />;
  }
};

const Skills = ({ number, sectionTitle, items, ...rest }) => {
  return (
    <SkillsContainer {...rest}>
      <NewSectionTitle number={number} title={sectionTitle} />
      <SkillItemsContainer>
        {items.map(({ title, body }, idx) => (
          <SkillItem key={idx}>
            {renderImage(idx)}
            <SkillTitle>{title}</SkillTitle>
            <SkillBody>{body}</SkillBody>
          </SkillItem>
        ))}
      </SkillItemsContainer>
    </SkillsContainer>
  );
};

export default Skills;
