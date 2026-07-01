package com.hms.MediaMS.service;

import java.io.IOException;
import java.util.Optional;

import org.springframework.web.multipart.MultipartFile;

import com.hms.MediaMS.dto.MediaFileDTO;
import com.hms.MediaMS.entity.MediaFile;
import com.hms.MediaMS.exception.HmsException;

public interface MediaService {
  MediaFileDTO storeFile(MultipartFile file) throws IOException;

  public Optional<MediaFile> getFile(Long id) throws HmsException;
}
