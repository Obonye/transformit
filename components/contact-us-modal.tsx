import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  useDisclosure,
} from "@heroui/modal";
import React from "react";
import type { SiteSettings } from "@/sanity/content";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { Image } from "@heroui/image";
export default function ContactUsModal({
  settings,
}: {
  settings: SiteSettings;
}) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <>
      <Button
        className="text-sm font-normal text-white bg-custom-dark-blue rounded-none"
        radius="none"
        onPress={onOpen}
      >
        {settings.contactButton}
      </Button>
      <Modal
        isOpen={isOpen}
        placement="center"
        radius="none"
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(_onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {settings.contactButton}
                <Image
                  alt="team in office"
                  className="z-0 w-full h-full object-cover object-top"
                  height={200}
                  radius="none"
                  src={
                    settings.contactModalImageUrl ??
                    "/Animated Professional Team in Office.jpeg"
                  }
                  width={400}
                />
              </ModalHeader>
              <ModalBody className="flex flex-col gap-4 items-center ">
                <div className="flex flex-col w-full items-start gap-4 text-custom-dark-blue">
                  <p className="text-xl text-default-400 font-semibold">
                    {settings.contactModalHeading}
                  </p>
                  <p className="text-sm ">
                    {settings.contactModalText}
                  </p>
                  <Link
                    isExternal
                    showAnchorIcon
                    href={settings.bookingUrl}
                  >
                    {settings.contactModalLink}
                  </Link>

                  <hr />
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
